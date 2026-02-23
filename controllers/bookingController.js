export const bookConsultation = (req, res) => {
    const { firstName, lastName, email, phone, concern, message } = req.body;

    // Simulate database save
    console.log('--- New Consultation Request ---');
    console.log(`Name: ${firstName} ${lastName}`);
    console.log(`Email: ${email}`);
    console.log(`Phone: ${phone}`);
    console.log(`Concern: ${concern}`);
    console.log(`Message: ${message}`);
    console.log('--------------------------------');

    res.status(201).json({
        success: true,
        message: 'Consultation request received.'
    });
};
