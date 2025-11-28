import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER,
  port: 587,
  secure: false, 
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendOrderConfirmation = async (order, userEmail) => {
  if (!process.env.EMAIL_SERVER) {
      console.log('Email server not configured, skipping email.');
      return;
  }

  const mailOptions = {
    from: '"OWR" <noreply@owr.com>',
    to: userEmail,
    subject: `Order Confirmation #${order._id}`,
    html: `
      <div style="font-family: sans-serif; color: #333;">
        <h1>Thank you for your order!</h1>
        <p>Hi there,</p>
        <p>We have received your order <strong>#${order._id}</strong>.</p>
        
        <h2>Order Summary</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="border-bottom: 1px solid #eee; text-align: left;">
              <th style="padding: 10px;">Item</th>
              <th style="padding: 10px;">Qty</th>
              <th style="padding: 10px;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${order.orderItems.map(item => `
              <tr style="border-bottom: 1px solid #eee;">
                <td style="padding: 10px;">${item.name} ${item.variant ? `(${item.variant})` : ''}</td>
                <td style="padding: 10px;">${item.qty}</td>
                <td style="padding: 10px;">$${item.price}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        
        <p style="text-align: right; font-size: 1.2em; margin-top: 20px;">
          <strong>Total: $${order.totalPrice}</strong>
        </p>

        <p>We will notify you when your order ships.</p>
        <p>Thanks,<br/>OWR Team</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Order confirmation email sent to ' + userEmail);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
