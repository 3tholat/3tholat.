// Shared JavaScript across all pages
console.log('3tholt App loaded');

// Function to send registration data to email
function sendRegistrationData(formData) {
    // In a real implementation, you would use EmailJS or a backend service
    console.log('Sending registration data to email:', formData);
    
    // For demo purposes, just log to console
    const emailData = {
        to: 'joystickuser94@gmail.com',
        subject: 'تسجيل جديد في 3tholt',
        body: `
            اسم المستخدم: ${formData.name}
            رقم الهاتف: ${formData.phone}
            انستجرام: ${formData.instagram}
            البريد الإلكتروني: ${formData.email}
            الوزن: ${formData.weight} كجم
            الطول: ${formData.height} سم
            الجنس: ${formData.gender}
            الهدف: ${formData.goal}
        `
    };
    
    console.log('Email data:', emailData);
    return true;
}

// Function to send complaint to email
function sendComplaintData(formData) {
    // In a real implementation, you would use EmailJS or a backend service
    console.log('Sending complaint data to email:', formData);
    
    const emailData = {
        to: '3dholat@gmail.com',
        subject: 'شكوى جديدة من مستخدم',
        body: `
            البريد الإلكتروني: ${formData.email}
            نص الشكوى: ${formData.message}
        `
    };
    
    console.log('Email data:', emailData);
    return true;
}

// Handle registration form submission
document.addEventListener('DOMContentLoaded', function() {
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                instagram: document.getElementById('instagram').value,
                email: document.getElementById('email').value,
                weight: document.getElementById('weight').value,
                height: document.getElementById('height').value,
                gender: document.getElementById('gender').value,
                goal: document.getElementById('goal').value
            };
            
            if (sendRegistrationData(formData)) {
                window.location.href = 'dashboard.html';
            }
        });
    }
    
    // Handle complaint form submission
    const complaintForm = document.getElementById('complaintForm');
    if (complaintForm) {
        complaintForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                email: document.getElementById('complaintEmail').value,
                message: document.getElementById('complaintMessage').value
            };
            
            if (sendComplaintData(formData)) {
                alert('تم استلام شكواك وسيتم الرد عليها في أقرب وقت ممكن.');
                complaintForm.reset();
            }
        });
    }
});