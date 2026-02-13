const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thank you! Your message has been sent to 180 Daraga team.");
        contactForm.reset();
    });
}

const committeesData = {
    technical: {
        title: "Technical Committee",
        desc: "In the Technical Committee, we dive deep into the world of coding. You will learn Web Development (HTML, CSS, JavaScript) from scratch, solve complex algorithms, and build real-world projects. It's not just about coding; it's about thinking like a software engineer.",
        img: "tech.jpg"
    },
    graphic: {
        title: "Graphic Design",
        desc: "Visuals speak louder than words. Here, you will master Adobe Photoshop and Illustrator. We focus on branding, social media designs, and typography. You will learn how to translate ideas into stunning visual identities that capture attention.",
        img: "graphic.jpg"
    },
    video: {
        title: "Video Editing",
        desc: "Storytelling through motion. You will learn Montage using Adobe Premiere Pro and visual effects with After Effects. We teach you how to cut, color grade, and add sound design to create compelling videos for our events.",
        img: "video.jpg"
    },
    smm: {
        title: "Social Media Marketing",
        desc: "The voice of 180 Daraga. In SMM, you will learn how to create content strategies, manage pages, analyze insights, and engage with the audience. You are the bridge between the entity and the public.",
        img: "smm.jpg"
    },
    pr: {
        title: "Public Relations",
        desc: "The face of the entity. PR is about building relationships. You will learn negotiation skills, how to deal with sponsors, manage crisis communication, and represent 180 Daraga in external events.",
        img: "pr.jpg"
    }
};

const modal = document.getElementById('teamModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalImage = document.getElementById('modalImage');

function openModal(committeeKey) {
    const data = committeesData[committeeKey];
    
    if (data && modal) {
        modalTitle.innerText = data.title;
        modalDesc.innerText = data.desc;
        modalImage.src = data.img; 
        modal.classList.add('show'); 
        modal.style.display = "flex";
    }
}

function closeModal() {
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = "none";
        }, 300);
    }
}

window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}