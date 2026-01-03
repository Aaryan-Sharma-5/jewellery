"use server";

interface InquiryData {
  name: string;
  phone: string;
  email: string;
  productName: string;
}

interface InquiryResult {
  success: boolean;
  error?: string;
}

export async function submitInquiry(data: InquiryData): Promise<InquiryResult> {
  try {
    // Validate data
    if (!data.name || !data.phone || !data.email || !data.productName) {
      return { success: false, error: "All fields are required" };
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return { success: false, error: "Invalid email address" };
    }

    // Phone validation (basic)
    const phoneRegex = /^[0-9+\-\s]{10,}$/;
    if (!phoneRegex.test(data.phone)) {
      return { success: false, error: "Invalid phone number" };
    }

    // Log the inquiry (in production, this would go to Supabase)
    console.log("New inquiry received:", {
      name: data.name,
      phone: data.phone,
      email: data.email,
      productName: data.productName,
      timestamp: new Date().toISOString(),
    });

    // TODO: Supabase Integration
    // Uncomment and configure when Supabase is set up:
    /*
    import { createClient } from '@supabase/supabase-js';
    
    const supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_ANON_KEY!
    );

    const { error: dbError } = await supabase
      .from('inquiries')
      .insert({
        name: data.name,
        phone: data.phone,
        email: data.email,
        product_name: data.productName,
      });

    if (dbError) {
      console.error('Supabase error:', dbError);
      return { success: false, error: 'Failed to save inquiry' };
    }
    */

    // TODO: Resend Email Integration
    // Uncomment and configure when Resend is set up:
    /*
    import { Resend } from 'resend';
    
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: 'Lumière <noreply@lumiere.com>',
      to: 'owner@lumiere.com',
      subject: `New Inquiry: ${data.productName}`,
      html: `
        <h2>New Product Inquiry</h2>
        <p><strong>Product:</strong> ${data.productName}</p>
        <p><strong>Customer Name:</strong> ${data.name}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
      `,
    });
    */

    return { success: true };
  } catch (error) {
    console.error("Inquiry submission error:", error);
    return { success: false, error: "An unexpected error occurred" };
  }
}
