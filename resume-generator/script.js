document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const locationInput = document.getElementById('location');
    const jobTitleInput = document.getElementById('job-title');
    const summaryInput = document.getElementById('summary');
    const skillsInput = document.getElementById('skills-input');
    const addSkillBtn = document.getElementById('add-skill');
    const skillsContainer = document.getElementById('skills-container');
    const experienceContainer = document.getElementById('experience-container');
    const addExperienceBtn = document.getElementById('add-experience');
    const educationContainer = document.getElementById('education-container');
    const addEducationBtn = document.getElementById('add-education');
    const generateResumeBtn = document.getElementById('generate-resume');
    const resetFormBtn = document.getElementById('reset-form');
    const downloadPdfBtn = document.getElementById('download-pdf');
    const printResumeBtn = document.getElementById('print-resume');
    
    // Skills array
    let skills = ['HTML', 'CSS', 'JavaScript', 'Python'];
    
    // Initialize skills display
    updateSkillsDisplay();
    
    // Add skill event
    addSkillBtn.addEventListener('click', addSkill);
    skillsInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addSkill();
        }
    });
    
    // Add experience event
    addExperienceBtn.addEventListener('click', addExperience);
    
    // Add education event
    addEducationBtn.addEventListener('click', addEducation);
    
    // Generate resume event
    generateResumeBtn.addEventListener('click', generateResume);
    
    // Reset form event
    resetFormBtn.addEventListener('click', resetForm);
    
    // Print resume event
    printResumeBtn.addEventListener('click', function() {
        window.print();
    });
    
    // Function to add skill
    function addSkill() {
        const skillText = skillsInput.value.trim();
        if (skillText) {
            const newSkills = skillText.split(',').map(s => s.trim()).filter(s => s);
            skills.push(...newSkills);
            skillsInput.value = '';
            updateSkillsDisplay();
        }
    }
    
    // Function to update skills display
    function updateSkillsDisplay() {
        skillsContainer.innerHTML = '';
        skills.forEach((skill, index) => {
            const skillElement = document.createElement('span');
            skillElement.className = 'skill-tag';
            skillElement.innerHTML = `
                ${skill}
                <i class="fas fa-times" data-index="${index}"></i>
            `;
            skillsContainer.appendChild(skillElement);
        });
        
        // Add remove event to each skill
        document.querySelectorAll('.skill-tag i').forEach(icon => {
            icon.addEventListener('click', function(e) {
                e.stopPropagation();
                const index = parseInt(this.getAttribute('data-index'));
                skills.splice(index, 1);
                updateSkillsDisplay();
            });
        });
    }
    
    // Function to add experience section
    function addExperience() {
        const experienceItem = document.createElement('div');
        experienceItem.className = 'experience-item';
        experienceItem.innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label>Job Title</label>
                    <input type="text" class="exp-title" placeholder="Senior Developer">
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" class="exp-company" placeholder="Tech Company Inc.">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="text" class="exp-start" placeholder="Jan 2020">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="text" class="exp-end" placeholder="Present">
                </div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="exp-desc" placeholder="Describe your responsibilities and achievements..." rows="3"></textarea>
            </div>
            <button type="button" class="btn-secondary remove-experience">
                <i class="fas fa-trash"></i> Remove Experience
            </button>
        `;
        
        experienceContainer.appendChild(experienceItem);
        
        // Add remove event to the new button
        experienceItem.querySelector('.remove-experience').addEventListener('click', function() {
            experienceItem.remove();
        });
    }
    
    // Function to add education section
    function addEducation() {
        const educationItem = document.createElement('div');
        educationItem.className = 'education-item';
        educationItem.innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label>Degree</label>
                    <input type="text" class="edu-degree" placeholder="Bachelor of Science">
                </div>
                <div class="form-group">
                    <label>Field of Study</label>
                    <input type="text" class="edu-field" placeholder="Computer Science">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Institution</label>
                    <input type="text" class="edu-school" placeholder="University Name">
                </div>
                <div class="form-group">
                    <label>Graduation Year</label>
                    <input type="text" class="edu-year" placeholder="2020">
                </div>
            </div>
            <button type="button" class="btn-secondary remove-education">
                <i class="fas fa-trash"></i> Remove Education
            </button>
        `;
        
        educationContainer.appendChild(educationItem);
        
        // Add remove event to the new button
        educationItem.querySelector('.remove-education').addEventListener('click', function() {
            educationItem.remove();
        });
    }
    
    // Function to generate resume preview
    function generateResume() {
        // Get personal information
        const name = nameInput.value || 'Your Name';
        const email = emailInput.value || 'email@example.com';
        const phone = phoneInput.value || '+1 (123) 456-7890';
        const location = locationInput.value || 'City, Country';
        const jobTitle = jobTitleInput.value || 'Your Job Title';
        const summary = summaryInput.value || 'Your professional summary will appear here.';
        
        // Update resume header
        document.querySelector('.resume-name').textContent = name;
        document.querySelector('.resume-title').textContent = jobTitle;
        document.querySelector('.contact-info p:nth-child(1)').innerHTML = `<i class="fas fa-envelope"></i> ${email}`;
        document.querySelector('.contact-info p:nth-child(2)').innerHTML = `<i class="fas fa-phone"></i> ${phone}`;
        document.querySelector('.contact-info p:nth-child(3)').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${location}`;
        
        // Update summary
        document.querySelector('.summary-text').textContent = summary;
        
        // Update skills
        const skillsList = document.querySelector('.skills-list');
        skillsList.innerHTML = '';
        skills.forEach(skill => {
            const skillElement = document.createElement('span');
            skillElement.className = 'skill-tag';
            skillElement.textContent = skill;
            skillsList.appendChild(skillElement);
        });
        
        // Update experience
        const experienceSection = document.querySelector('#resume-preview .experience-item');
        const experienceItems = document.querySelectorAll('#experience-container .experience-item');
        
        if (experienceItems.length > 0) {
            experienceSection.innerHTML = '';
            experienceItems.forEach(item => {
                const title = item.querySelector('.exp-title').value || 'Job Title';
                const company = item.querySelector('.exp-company').value || 'Company Name';
                const start = item.querySelector('.exp-start').value || 'Start Date';
                const end = item.querySelector('.exp-end').value || 'End Date';
                const desc = item.querySelector('.exp-desc').value || 'Description of responsibilities and achievements.';
                
                const expElement = document.createElement('div');
                expElement.className = 'experience-item';
                expElement.innerHTML = `
                    <h3>${title}</h3>
                    <p class="company">${company} | ${start} - ${end}</p>
                    <p class="experience-description">${desc}</p>
                `;
                experienceSection.appendChild(expElement);
            });
        }
        
        // Update education
        const educationSection = document.querySelector('#resume-preview .education-item');
        const educationItems = document.querySelectorAll('#education-container .education-item');
        
        if (educationItems.length > 0) {
            educationSection.innerHTML = '';
            educationItems.forEach(item => {
                const degree = item.querySelector('.edu-degree').value || 'Degree';
                const field = item.querySelector('.edu-field').value || 'Field of Study';
                const school = item.querySelector('.edu-school').value || 'Institution Name';
                const year = item.querySelector('.edu-year').value || 'Graduation Year';
                
                const eduElement = document.createElement('div');
                eduElement.className = 'education-item';
                eduElement.innerHTML = `
                    <h3>${degree} in ${field}</h3>
                    <p class="school">${school} | ${year}</p>
                `;
                educationSection.appendChild(eduElement);
            });
        }
        
        // Enable download and print buttons
        downloadPdfBtn.disabled = false;
        printResumeBtn.disabled = false;
        
        // Show success message
        showNotification('Resume generated successfully!', 'success');
    }
    
    // Function to reset form
    function resetForm() {
        if (confirm('Are you sure you want to reset the form? All data will be lost.')) {
            // Reset all inputs
            document.querySelectorAll('input, textarea').forEach(input => {
                if (input.id !== 'skills-input') {
                    input.value = '';
                }
            });
            
            // Reset skills
            skills = ['HTML', 'CSS', 'JavaScript', 'Python'];
            skillsInput.value = '';
            updateSkillsDisplay();
            
            // Reset experience and education containers (keep first item)
            while (experienceContainer.children.length > 1) {
                experienceContainer.lastChild.remove();
            }
            
            while (educationContainer.children.length > 1) {
                educationContainer.lastChild.remove();
            }
            
            // Reset first items
            const firstExp = experienceContainer.querySelector('.experience-item');
            firstExp.querySelector('.exp-title').value = '';
            firstExp.querySelector('.exp-company').value = '';
            firstExp.querySelector('.exp-start').value = '';
            firstExp.querySelector('.exp-end').value = '';
            firstExp.querySelector('.exp-desc').value = '';
            
            const firstEdu = educationContainer.querySelector('.education-item');
            firstEdu.querySelector('.edu-degree').value = '';
            firstEdu.querySelector('.edu-field').value = '';
            firstEdu.querySelector('.edu-school').value = '';
            firstEdu.querySelector('.edu-year').value = '';
            
            // Disable download and print buttons
            downloadPdfBtn.disabled = true;
            printResumeBtn.disabled = true;
            
            // Reset preview
            generateResume();
            
            showNotification('Form reset successfully!', 'info');
        }
    }
    
    // Function to show notification
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // Initialize with sample data for demonstration
    function initializeSampleData() {
        nameInput.value = 'Alex Johnson';
        emailInput.value = 'alex.johnson@example.com';
        phoneInput.value = '+1 (555) 123-4567';
        locationInput.value = 'San Francisco, CA';
        jobTitleInput.value = 'Full Stack Developer';
        summaryInput.value = 'Experienced Full Stack Developer with 5+ years of expertise in building scalable web applications. Passionate about clean code, responsive design, and user experience. Strong background in both frontend and backend technologies.';
        
        skillsInput.value = '';
        skills = ['JavaScript', 'Python', 'React', 'Node.js', 'MongoDB', 'Docker', 'AWS', 'Git'];
        updateSkillsDisplay();
        
        // Set sample experience
        const expTitle = experienceContainer.querySelector('.exp-title');
        const expCompany = experienceContainer.querySelector('.exp-company');
        const expStart = experienceContainer.querySelector('.exp-start');
        const expEnd = experienceContainer.querySelector('.exp-end');
        const expDesc = experienceContainer.querySelector('.exp-desc');
        
        expTitle.value = 'Senior Full Stack Developer';
        expCompany.value = 'Tech Solutions Inc.';
        expStart.value = 'Jan 2020';
        expEnd.value = 'Present';
        expDesc.value = 'Led a team of 5 developers in building scalable web applications. Implemented CI/CD pipelines reducing deployment time by 40%. Developed RESTful APIs serving 10,000+ daily requests.';
        
        // Set sample education
        const eduDegree = educationContainer.querySelector('.edu-degree');
        const eduField = educationContainer.querySelector('.edu-field');
        const eduSchool = educationContainer.querySelector('.edu-school');
        const eduYear = educationContainer.querySelector('.edu-year');
        
        eduDegree.value = 'Bachelor of Science';
        eduField.value = 'Computer Science';
        eduSchool.value = 'Stanford University';
        eduYear.value = '2018';
        
        // Generate initial preview
        generateResume();
    }
    
    // Initialize with sample data
    initializeSampleData();
});