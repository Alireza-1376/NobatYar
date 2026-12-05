const nodemailer = require("nodemailer");

const transport = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
        user: "d19f3ca29b479d",
        pass: "21dad89ac380ee"
    }
});

const sendEmail = async (to, code) => {

    const info = await transport.sendMail({
        from: "نوبت یار",
        to: to,
        subject: "بازیابی رمز عبور",
        text: `
            سلام،
 
            کد بازیابی رمز عبور شما:

            ${code}

            این کد فقط 5 دقیقه اعتبار دارد.
        `,

        html: `
            <div style="font-family: Tahoma; direction: rtl;">
                <h2>بازیابی رمز عبور</h2>
                <p>کد بازیابی رمز عبور شما:</p>
                <h1>${code}</h1>
                <p>این کد فقط 5 دقیقه اعتبار دارد.</p>
            </div>
        `,
    });

    console.log("Email sent:", info.messageId);

    return info;
};

module.exports = sendEmail;
