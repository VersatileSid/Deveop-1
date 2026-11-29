import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export async function POST(request: Request) {
  try {
    const { college_id, college_email, full_name, branch, section, semester, password } = await request.json();

    if (!college_id || !college_email || !full_name || !branch || !section || !semester || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const supabaseAdmin = createAdminClient();

    // 1. Check if college_id or college_email already exists in profiles
    const { data: existingProfile } = await supabaseAdmin
      .from('profiles')
      .select('college_id, college_email')
      .or(`college_id.eq.${college_id},college_email.eq.${college_email}`)
      .single();

    if (existingProfile) {
      return NextResponse.json({ error: 'College ID or Email is already registered' }, { status: 400 });
    }

    // 2. Generate 6-digit OTP
    const otp_code = Math.floor(100000 + Math.random() * 900000).toString();
    const expires_at = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 mins

    // 3. Store OTP in database
    const { error: otpError } = await supabaseAdmin.from('otp_verifications').insert({
      college_id,
      college_email,
      otp_code,
      expires_at,
      verified: false,
    });

    if (otpError) {
      return NextResponse.json({ error: otpError.message }, { status: 500 });
    }

    // In production, integrate email service (SendGrid, Resend, Nodemailer). 
    // For demo/development speed, we return OTP in response or log it.
    console.log(`[DEV MODE] OTP for ${college_email} (${college_id}): ${otp_code}`);

    return NextResponse.json({ 
      success: true, 
      message: 'OTP sent successfully',
      // For testing convenience when email service isn't wired yet:
      dev_otp: otp_code 
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 });
  }
}
