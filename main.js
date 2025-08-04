import './style.css'

const careerData = {
  doctor: {
    title: "Doctor",
    icon: "🩺",
    description: "Heal and care for patients while making a meaningful impact on lives",
    criteria: [
      "Strong academic performance in Science subjects (Biology, Chemistry, Physics)",
      "NEET qualification with competitive scores",
      "Excellent communication and interpersonal skills",
      "Emotional resilience and empathy",
      "Physical and mental stamina",
      "Dedication to continuous learning"
    ],
    colleges: [
      "All India Institute of Medical Sciences (AIIMS), New Delhi",
      "Christian Medical College (CMC), Vellore",
      "Armed Forces Medical College (AFMC), Pune",
      "King George's Medical University, Lucknow",
      "Maulana Azad Medical College, New Delhi",
      "Grant Medical College, Mumbai",
      "Madras Medical College, Chennai",
      "Institute of Medical Sciences, BHU"
    ],
    education: "5.5 years (MBBS) + 3 years (MD/MS specialization)",
    salary: "₹6-15 LPA (starting) | ₹25-50+ LPA (experienced)",
    skills: ["Medical Knowledge", "Patient Care", "Diagnosis", "Surgery", "Research", "Communication"]
  },
  engineer: {
    title: "Engineer",
    icon: "⚙️",
    description: "Design and build innovative solutions that shape the future",
    criteria: [
      "Strong foundation in Mathematics and Physics",
      "JEE Main/Advanced qualification",
      "Problem-solving and analytical thinking",
      "Creativity and innovation mindset",
      "Technical aptitude",
      "Attention to detail"
    ],
    colleges: [
      "Indian Institute of Technology (IIT) - All campuses",
      "National Institute of Technology (NIT) - All campuses",
      "Indian Institute of Information Technology (IIIT)",
      "Delhi Technological University (DTU)",
      "Birla Institute of Technology and Science (BITS)",
      "Vellore Institute of Technology (VIT)",
      "SRM Institute of Science and Technology",
      "Manipal Institute of Technology"
    ],
    education: "4 years (B.Tech/B.E.) + 2 years (M.Tech - optional)",
    salary: "₹4-12 LPA (starting) | ₹15-40+ LPA (experienced)",
    skills: ["Programming", "Problem Solving", "Design", "Analysis", "Project Management", "Innovation"]
  },
  ca: {
    title: "Chartered Accountant",
    icon: "📊",
    description: "Navigate financial complexities and drive business success",
    criteria: [
      "Strong mathematical and analytical skills",
      "Commerce background preferred",
      "Attention to detail and accuracy",
      "Understanding of business and finance",
      "Ethical mindset and integrity",
      "Patience for detailed work"
    ],
    colleges: [
      "Institute of Chartered Accountants of India (ICAI) - All branches",
      "Shri Ram College of Commerce (SRCC), Delhi",
      "Lady Shri Ram College, Delhi",
      "St. Xavier's College, Mumbai",
      "Christ University, Bangalore",
      "Loyola College, Chennai",
      "Hindu College, Delhi",
      "Hansraj College, Delhi"
    ],
    education: "3-5 years (CA Foundation + Intermediate + Final + Articleship)",
    salary: "₹6-12 LPA (starting) | ₹20-50+ LPA (experienced)",
    skills: ["Accounting", "Taxation", "Auditing", "Financial Analysis", "Compliance", "Advisory"]
  },
  entrepreneur: {
    title: "Entrepreneur",
    icon: "🚀",
    description: "Turn ideas into reality and create your own path to success",
    criteria: [
      "Risk-taking ability and resilience",
      "Leadership and vision",
      "Business acumen and market understanding",
      "Networking and communication skills",
      "Financial management knowledge",
      "Adaptability and innovation"
    ],
    colleges: [
      "Indian School of Business (ISB), Hyderabad",
      "Indian Institute of Management (IIM) - All campuses",
      "XLRI Xavier School of Management, Jamshedpur",
      "SP Jain School of Global Management",
      "Narsee Monjee Institute of Management Studies (NMIMS)",
      "Symbiosis Institute of Business Management",
      "Faculty of Management Studies (FMS), Delhi",
      "Entrepreneurship Development Institute of India"
    ],
    education: "3-4 years (BBA/B.Com) + 2 years (MBA - recommended)",
    salary: "Variable (₹0-∞) - Depends on business success",
    skills: ["Leadership", "Strategic Thinking", "Marketing", "Finance", "Networking", "Innovation"]
  },
  artist: {
    title: "Artist",
    icon: "🎨",
    description: "Express creativity and inspire others through visual storytelling",
    criteria: [
      "Creative vision and artistic talent",
      "Portfolio of original work",
      "Understanding of art history and techniques",
      "Patience and dedication to craft",
      "Visual communication skills",
      "Openness to criticism and growth"
    ],
    colleges: [
      "National Institute of Design (NID), Ahmedabad",
      "Sir J.J. School of Art, Mumbai",
      "College of Art, Delhi",
      "Government College of Art & Craft, Kolkata",
      "Chitrakala Parishath, Bangalore",
      "Jamia Millia Islamia (Fine Arts), Delhi",
      "Banaras Hindu University (Fine Arts)",
      "Maharaja Sayajirao University (Fine Arts), Vadodara"
    ],
    education: "3-4 years (BFA) + 2 years (MFA - optional)",
    salary: "₹2-8 LPA (starting) | ₹10-30+ LPA (established)",
    skills: ["Drawing", "Painting", "Digital Art", "Creativity", "Art History", "Visual Communication"]
  },
  lawyer: {
    title: "Lawyer",
    icon: "⚖️",
    description: "Advocate for justice and navigate the complexities of law",
    criteria: [
      "Strong analytical and logical reasoning",
      "CLAT qualification",
      "Excellent communication and oratory skills",
      "Research and writing abilities",
      "Ethical standards and integrity",
      "Patience for detailed legal work"
    ],
    colleges: [
      "National Law School of India University (NLSIU), Bangalore",
      "National Academy of Legal Studies and Research (NALSAR), Hyderabad",
      "West Bengal National University of Juridical Sciences, Kolkata",
      "National Law Institute University, Bhopal",
      "Gujarat National Law University, Gandhinagar",
      "Rajiv Gandhi School of Intellectual Property Law, Kharagpur",
      "Jamia Millia Islamia (Law), Delhi",
      "Faculty of Law, Delhi University"
    ],
    education: "5 years (BA LLB integrated) or 3 years (LLB after graduation)",
    salary: "₹3-10 LPA (starting) | ₹15-50+ LPA (experienced)",
    skills: ["Legal Research", "Advocacy", "Writing", "Analysis", "Negotiation", "Client Relations"]
  }
}

function renderHomePage() {
  document.querySelector('#app').innerHTML = `
    <header class="hero">
      <h1 class="headline">Career Compass</h1>
      <p class="subheadline">Discover your perfect career path with personalized recommendations</p>
    </header>
    
    <main class="careers-section">
      <div class="careers-grid">
        ${Object.entries(careerData).map(([key, career]) => `
          <div class="career-card ${key}" data-career="${key}">
            <div class="card-icon">${career.icon}</div>
            <h3>${career.title}</h3>
            <p>${career.description}</p>
          </div>
        `).join('')}
      </div>
    </main>
  `
  
  document.querySelectorAll('.career-card').forEach(card => {
    card.addEventListener('click', () => {
      const careerKey = card.dataset.career
      renderCareerPage(careerKey)
    })
  })
}

function renderCareerPage(careerKey) {
  const career = careerData[careerKey]
  
  document.querySelector('#app').innerHTML = `
    <header class="career-header ${careerKey}">
      <button class="back-btn" onclick="renderHomePage()">← Back to Careers</button>
      <div class="career-hero">
        <div class="career-icon">${career.icon}</div>
        <h1>${career.title}</h1>
        <p>${career.description}</p>
      </div>
    </header>
    
    <main class="career-details">
      <div class="details-grid">
        <section class="detail-card">
          <h2>📋 Eligibility Criteria</h2>
          <ul>
            ${career.criteria.map(criterion => `<li>${criterion}</li>`).join('')}
          </ul>
        </section>
        
        <section class="detail-card">
          <h2>🎓 Top Colleges</h2>
          <ul>
            ${career.colleges.map(college => `<li>${college}</li>`).join('')}
          </ul>
        </section>
        
        <section class="detail-card">
          <h2>⏱️ Education Duration</h2>
          <p class="education-info">${career.education}</p>
        </section>
        
        <section class="detail-card">
          <h2>💰 Salary Range</h2>
          <p class="salary-info">${career.salary}</p>
        </section>
        
        <section class="detail-card skills-card">
          <h2>🛠️ Key Skills Required</h2>
          <div class="skills-grid">
            ${career.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
        </section>
      </div>
    </main>
  `
}

window.renderHomePage = renderHomePage

renderHomePage()