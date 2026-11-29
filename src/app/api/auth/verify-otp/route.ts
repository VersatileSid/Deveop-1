import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    const { college_id, college_email, full_name, branch, section, semester, password, otp_code } = await request.json();

    if (!college_id || !college_email || !otp_code || !password) {
      return NextResponse.json({ error: 'Missing required registration parameters' }, { status: 400 });
    }

    const supabaseAdmin = createAdminClient();

    // 1. Verify OTP
    const { data: otpRecord, error: otpFetchError } = await supabaseAdmin
      .from('otp_verifications')
      .select('*')
      .eq('college_id', college_id)
      .eq('college_email', college_email)
      .eq('verified', false)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (otpFetchError || !otpRecord) {
      return NextResponse.json({ error: 'No active OTP verification request found' }, { status: 400 });
    }

    if (otpRecord.otp_code !== otp_code) {
      return NextResponse.json({ error: 'Invalid OTP code' }, { status: 400 });
    }

    if (new Date(otpRecord.expires_at) < new Date()) {
      return NextResponse.json({ error: 'OTP has expired. Please request a new one.' }, { status: 400 });
    }

    // 2. Mark OTP as verified
    await supabaseAdmin
      .from('otp_verifications')
      .update({ verified: true })
      .eq('id', otpRecord.id);

    // 3. Create Supabase Auth User
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: college_email,
      password: password,
      email_confirm: true,
    });

    if (authError || !authData.user) {
      return NextResponse.json({ error: authError?.message || 'Failed to create auth user' }, { status: 400 });
    }

    const userId = authData.user.id;

    // 4. Create Profile
    const { error: profileError } = await supabaseAdmin.from('profiles').insert({
      id: userId,
      college_id,
      full_name,
      college_email,
      branch,
      section,
      semester: parseInt(semester, 10),
      role: 'student',
      status: 'active',
    });

    if (profileError) {
      // Cleanup auth user if profile creation fails
      await supabaseAdmin.auth.admin.deleteUser(userId);
      return NextResponse.json({ error: profileError.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: 'Account successfully created and verified!' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 });
  }
}
