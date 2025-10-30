// DOM Elements
const eventTitle = document.getElementById('eventTitle');
const hostName = document.getElementById('hostName');
const eventDate = document.getElementById('eventDate');
const eventTime = document.getElementById('eventTime');
const eventLocation = document.getElementById('eventLocation');
const eventDescription = document.getElementById('eventDescription');
const rsvpInfo = document.getElementById('rsvpInfo');
const templateSelect = document.getElementById('templateSelect');
const colorPicker = document.getElementById('colorPicker');
const fontSelect = document.getElementById('fontSelect');
const textColorPicker = document.getElementById('textColorPicker');
const accentColorPicker = document.getElementById('accentColorPicker');
const layoutSelect = document.getElementById('layoutSelect');
const textAlignment = document.getElementById('textAlignment');
const showDate = document.getElementById('showDate');
const showTime = document.getElementById('showTime');
const showLocation = document.getElementById('showLocation');
const showRSVP = document.getElementById('showRSVP');

const previewTitle = document.getElementById('previewTitle');
const previewHostName = document.getElementById('previewHostName');
const previewDate = document.getElementById('previewDate');
const previewTime = document.getElementById('previewTime');
const previewLocation = document.getElementById('previewLocation');
const previewDescription = document.getElementById('previewDescription');
const previewRSVPInfo = document.getElementById('previewRSVPInfo');
const invitationPreview = document.getElementById('invitationPreview');
const invitationContent = document.querySelector('.invitation-content');

const viewBtn = document.getElementById('viewBtn');
const downloadBtn = document.getElementById('downloadBtn');
const shareBtn = document.getElementById('shareBtn');
const startCreatingBtn = document.getElementById('startCreating');

const previewModal = document.getElementById('previewModal');
const modalPreview = document.getElementById('modalPreview');
const modalDownloadBtn = document.getElementById('modalDownloadBtn');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const closeModal = document.querySelectorAll('.close');

const shareModal = document.getElementById('shareModal');
const shareLink = document.getElementById('shareLink');
const copyLinkBtn = document.getElementById('copyLinkBtn');
const shareOptions = document.querySelectorAll('.share-option');

const templatesGrid = document.getElementById('templatesGrid');
const categoryTabs = document.querySelectorAll('.tab-btn');
const panelTabs = document.querySelectorAll('.panel-tab');
const tabContents = document.querySelectorAll('.tab-content');

// Current template data
let currentTemplate = null;

// Initialize the application
function initializeApp() {
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    eventDate.valueAsDate = tomorrow;
    
    // Set default time to 6 PM
    eventTime.value = "18:00";
    
    // Load templates
    loadTemplates();
    
    // Update preview with initial values
    updatePreview();
    
    // Add event listeners
    addEventListeners();
    
    // Initialize template select dropdown
    populateTemplateSelect();
}

// Load templates into the templates grid
function loadTemplates() {
    templatesGrid.innerHTML = '';
    
    templatesData.forEach(template => {
        const templateCard = document.createElement('div');
        templateCard.className = 'template-card';
        templateCard.setAttribute('data-category', template.category);
        
        templateCard.innerHTML = `
            <div class="template-preview" style="background: ${template.background}"></div>
            <div class="template-info">
                <h3>${template.name}</h3>
                <p>${template.description}</p>
                <button class="use-template-btn" data-id="${template.id}">Use This Template</button>
            </div>
        `;
        
        templatesGrid.appendChild(templateCard);
    });
    
    // Add event listeners to template buttons
    document.querySelectorAll('.use-template-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const templateId = this.getAttribute('data-id');
            applyTemplate(templateId);
            // Scroll to designer section
            document.getElementById('designer').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

// Populate template select dropdown
function populateTemplateSelect() {
    templateSelect.innerHTML = '';
    
    templatesData.forEach(template => {
        const option = document.createElement('option');
        option.value = template.id;
        option.textContent = template.name;
        templateSelect.appendChild(option);
    });
}

// Apply a template to the designer
function applyTemplate(templateId) {
    const template = templatesData.find(t => t.id === templateId);
    if (!template) return;
    
    currentTemplate = template;
    
    // Update template select
    templateSelect.value = templateId;
    
    // Apply template styles
    invitationPreview.style.background = template.background;
    invitationPreview.style.fontFamily = template.fontFamily;
    invitationPreview.style.color = template.textColor;
    
    // Update form values
    colorPicker.value = template.backgroundColor || '#f8f8f8';
    fontSelect.value = template.fontFamily;
    textColorPicker.value = template.textColor;
    
    // Update preview
    updatePreview();
}

// Add event listeners to form controls
function addEventListeners() {
    // Content inputs
    eventTitle.addEventListener('input', updatePreview);
    hostName.addEventListener('input', updatePreview);
    eventDate.addEventListener('change', updatePreview);
    eventTime.addEventListener('change', updatePreview);
    eventLocation.addEventListener('input', updatePreview);
    eventDescription.addEventListener('input', updatePreview);
    rsvpInfo.addEventListener('input', updatePreview);
    
    // Design inputs
    templateSelect.addEventListener('change', function() {
        applyTemplate(this.value);
    });
    colorPicker.addEventListener('input', updatePreview);
    fontSelect.addEventListener('change', updatePreview);
    textColorPicker.addEventListener('input', updatePreview);
    accentColorPicker.addEventListener('input', updatePreview);
    
    // Layout inputs
    layoutSelect.addEventListener('change', updatePreview);
    textAlignment.addEventListener('change', updatePreview);
    showDate.addEventListener('change', updatePreview);
    showTime.addEventListener('change', updatePreview);
    showLocation.addEventListener('change', updatePreview);
    showRSVP.addEventListener('change', updatePreview);
    
    // Action buttons
    viewBtn.addEventListener('click', openPreviewModal);
    downloadBtn.addEventListener('click', downloadInvitation);
    shareBtn.addEventListener('click', openShareModal);
    startCreatingBtn.addEventListener('click', scrollToDesigner);
    
    // Modal buttons
    modalDownloadBtn.addEventListener('click', downloadFromModal);
    modalCloseBtn.addEventListener('click', closePreviewModal);
    
    // Category tabs
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            categoryTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Filter templates
            const category = this.getAttribute('data-category');
            filterTemplates(category);
        });
    });
    
    // Panel tabs
    panelTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            panelTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show corresponding content
            const tabName = this.getAttribute('data-tab');
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `${tabName}-tab`) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Close modals
    closeModal.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.style.display = 'none';
        });
    });
    
    // Share options
    shareOptions.forEach(option => {
        option.addEventListener('click', function() {
            const method = this.getAttribute('data-method');
            handleShare(method);
        });
    });
    
    // Copy link button
    copyLinkBtn.addEventListener('click', copyShareLink);
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === previewModal) {
            closePreviewModal();
        }
        if (e.target === shareModal) {
            shareModal.style.display = 'none';
        }
    });
}

// Filter templates by category
function filterTemplates(category) {
    const templateCards = document.querySelectorAll('.template-card');
    
    templateCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Update the invitation preview
function updatePreview() {
    // Update text content
    previewTitle.textContent = eventTitle.value || 'Your Event Title';
    previewHostName.textContent = hostName.value || 'Your Name';
    previewDescription.textContent = eventDescription.value || 'Event description will appear here';
    previewLocation.textContent = eventLocation.value || 'Event location';
    previewRSVPInfo.textContent = rsvpInfo.value || 'Please RSVP by date';
    
    // Format and display date
    if (eventDate.value) {
        const date = new Date(eventDate.value);
        previewDate.textContent = date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } else {
        previewDate.textContent = 'Select a date';
    }
    
    // Format and display time
    if (eventTime.value) {
        const time = eventTime.value;
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        previewTime.textContent = `${displayHour}:${minutes} ${ampm}`;
    } else {
        previewTime.textContent = 'Select a time';
    }
    
    // Show/hide elements based on checkboxes
    document.getElementById('previewDateItem').style.display = showDate.checked ? 'block' : 'none';
    document.getElementById('previewTimeItem').style.display = showTime.checked ? 'block' : 'none';
    document.getElementById('previewLocationItem').style.display = showLocation.checked ? 'block' : 'none';
    document.getElementById('previewRSVP').style.display = showRSVP.checked ? 'block' : 'none';
    
    // Apply design changes
    applyDesignChanges();
    
    // Apply layout changes
    applyLayoutChanges();
}

// Apply design changes to preview
function applyDesignChanges() {
    // Apply background color
    invitationPreview.style.backgroundColor = colorPicker.value;
    
    // Apply font family
    invitationPreview.style.fontFamily = fontSelect.value;
    
    // Apply text color
    invitationPreview.style.color = textColorPicker.value;
    
    // Apply accent color to certain elements
    const strongElements = invitationPreview.querySelectorAll('strong');
    strongElements.forEach(el => {
        el.style.color = accentColorPicker.value;
    });
}

// Apply layout changes to preview
function applyLayoutChanges() {
    // Remove all alignment classes
    invitationContent.classList.remove('centered', 'left-aligned', 'right-aligned');
    
    // Apply selected alignment
    if (textAlignment.value === 'center') {
        invitationContent.classList.add('centered');
        invitationContent.style.textAlign = 'center';
        document.querySelector('.event-details').style.textAlign = 'center';
    } else if (textAlignment.value === 'left') {
        invitationContent.classList.add('left-aligned');
        invitationContent.style.textAlign = 'left';
        document.querySelector('.event-details').style.textAlign = 'left';
    } else if (textAlignment.value === 'right') {
        invitationContent.classList.add('right-aligned');
        invitationContent.style.textAlign = 'right';
        document.querySelector('.event-details').style.textAlign = 'right';
    }
    
    // Apply layout style
    if (layoutSelect.value === 'split') {
        invitationPreview.style.padding = '20px';
        invitationContent.style.display = 'grid';
        invitationContent.style.gridTemplateColumns = '1fr 1fr';
        invitationContent.style.gap = '20px';
    } else {
        invitationPreview.style.padding = '30px';
        invitationContent.style.display = 'block';
    }
}

// Open preview modal
function openPreviewModal() {
    // Clone the preview content for the modal
    const previewClone = invitationPreview.cloneNode(true);
    modalPreview.innerHTML = '';
    modalPreview.appendChild(previewClone);
    
    // Show the modal
    previewModal.style.display = 'block';
}

// Close preview modal
function closePreviewModal() {
    previewModal.style.display = 'none';
}

// Download invitation as image
function downloadInvitation() {
    html2canvas(invitationPreview, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        logging: false,
        backgroundColor: invitationPreview.style.backgroundColor || '#ffffff'
    }).then(canvas => {
        // Create download link
        const link = document.createElement('a');
        link.download = 'invitation.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
}

// Download from modal
function downloadFromModal() {
    const modalInvitation = modalPreview.querySelector('.invitation-preview');
    
    html2canvas(modalInvitation, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: modalInvitation.style.backgroundColor || '#ffffff'
    }).then(canvas => {
        // Create download link
        const link = document.createElement('a');
        link.download = 'invitation.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
}

// Open share modal
function openShareModal() {
    // Generate a share link (in a real app, this would be a dynamic URL)
    const shareUrl = `${window.location.origin}${window.location.pathname}?invitation=preview`;
    shareLink.value = shareUrl;
    
    // Show the modal
    shareModal.style.display = 'block';
}

// Handle share method
function handleShare(method) {
    const shareUrl = shareLink.value;
    
    switch(method) {
        case 'link':
            // Already handled by the copy button
            break;
        case 'email':
            window.location.href = `mailto:?subject=Check out my invitation&body=I've created an invitation using InviteCraft! View it here: ${shareUrl}`;
            break;
        case 'social':
            // In a real app, you would open social sharing dialogs
            alert('Social sharing would open here in a production app');
            break;
    }
}

// Copy share link to clipboard
function copyShareLink() {
    shareLink.select();
    shareLink.setSelectionRange(0, 99999); // For mobile devices
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            // Show feedback
            const originalText = copyLinkBtn.textContent;
            copyLinkBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyLinkBtn.textContent = originalText;
            }, 2000);
        }
    } catch (err) {
        console.error('Failed to copy text: ', err);
    }
}

// Scroll to designer section
function scrollToDesigner() {
    document.getElementById('designer').scrollIntoView({
        behavior: 'smooth'
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);