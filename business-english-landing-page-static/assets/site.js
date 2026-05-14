(function () {
  var phoneNumber = '393288739435';
  var emailAddress = 'd.giusti25@gmail.com';

  function encode(value) {
    return encodeURIComponent(value || '');
  }

  function byId(id) {
    return document.getElementById(id);
  }

  function selectedValues(container, name) {
    return Array.prototype.slice.call(container.querySelectorAll('input[name="' + name + '"]:checked')).map(function (input) {
      return input.value;
    });
  }

  function getField(container, name) {
    var field = container.querySelector('[name="' + name + '"]');
    return field ? field.value.trim() : '';
  }

  function setNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var menu = document.querySelector('[data-nav-menu]');
    if (!toggle || !menu) return;
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  function chooseRecommendation(data) {
    var haystack = [
      data.industry,
      data.roleTeam,
      data.mainReason,
      data.needs.join(' '),
      data.enquiryType
    ].join(' ').toLowerCase();

    if (data.enquiryType === 'Company/team' && data.participants && data.participants !== '1-3') {
      return 'Business English for Teams';
    }
    if (haystack.indexOf('sales') >= 0 || haystack.indexOf('export') >= 0 || haystack.indexOf('negotiation') >= 0 || haystack.indexOf('sell') >= 0) {
      return 'English for Sales & Export';
    }
    if (haystack.indexOf('hospitality') >= 0 || haystack.indexOf('tourism') >= 0 || haystack.indexOf('customer service') >= 0 || haystack.indexOf('front office') >= 0) {
      return 'English for Hospitality & Customer Experience';
    }
    if (haystack.indexOf('executive') >= 0 || haystack.indexOf('manager') >= 0 || haystack.indexOf('consultant') >= 0 || haystack.indexOf('founder') >= 0) {
      return 'Executive Business English Coaching';
    }
    if (haystack.indexOf('meeting') >= 0 || haystack.indexOf('call') >= 0 || haystack.indexOf('presentation') >= 0) {
      return 'English for Meetings, Calls & Presentations';
    }
    if (data.enquiryType === 'Small private group') {
      return 'Business English for Teams';
    }
    return 'Business English training tailored to your role and communication goals';
  }

  function buildMessage(data) {
    var lines = [
      'Hello Deborah,',
      '',
      "I'm interested in Business English training.",
      '',
      'Enquiry type: ' + (data.enquiryType || 'Not specified'),
      data.fullName ? 'Name: ' + data.fullName : null,
      data.companyName ? 'Company: ' + data.companyName : null,
      data.industry ? 'Industry: ' + data.industry : null,
      data.roleTeam ? 'Role/team: ' + data.roleTeam : null,
      data.participants ? 'Participants: ' + data.participants : null,
      data.needs.length ? 'Main needs: ' + data.needs.join(', ') : null,
      data.mainReason ? 'Main reason: ' + data.mainReason : null,
      data.level ? 'Current level: ' + data.level : null,
      data.format ? 'Preferred format: ' + data.format : null,
      data.availability ? 'Availability: ' + data.availability : null,
      data.urgency ? 'Urgency: ' + data.urgency : null,
      '',
      'Recommended training type:',
      data.recommendation,
      '',
      'Additional notes:',
      data.notes || 'Not specified',
      '',
      'Could we discuss the best training option?',
      '',
      'Thank you.'
    ];
    return lines.filter(function (line) { return line !== null; }).join('\n').replace(/\n\n\n+/g, '\n\n');
  }

  function updateSendLinks(message) {
    var whatsapp = byId('sendWhatsApp');
    var email = byId('sendEmail');
    if (whatsapp) whatsapp.href = 'https://wa.me/' + phoneNumber + '?text=' + encode(message);
    if (email) email.href = 'mailto:' + emailAddress + '?subject=Business%20English%20Training%20Enquiry&body=' + encode(message);
  }

  function setupQuestionnaire() {
    var form = byId('trainingQuestionnaire');
    if (!form) return;

    var groups = Array.prototype.slice.call(document.querySelectorAll('[data-path]'));
    var resultPanel = byId('questionnaireResult');
    var recommendationText = byId('recommendationText');
    var messagePreview = byId('messagePreview');

    form.addEventListener('change', function (event) {
      if (!event.target.matches('[data-path-trigger]')) return;
      var activePath = event.target.getAttribute('data-path-trigger');
      groups.forEach(function (group) {
        group.classList.toggle('active', group.getAttribute('data-path') === activePath);
      });
      if (resultPanel) resultPanel.classList.remove('active');
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var selectedPathInput = form.querySelector('[data-path-trigger]:checked');
      if (!selectedPathInput) return;
      var path = selectedPathInput.getAttribute('data-path-trigger');
      var activeGroup = form.querySelector('[data-path="' + path + '"]');
      var data = {
        enquiryType: selectedPathInput.value,
        fullName: getField(activeGroup, 'fullName'),
        companyName: getField(activeGroup, 'companyName'),
        industry: getField(activeGroup, 'industry'),
        roleTeam: getField(activeGroup, 'roleTeam'),
        participants: getField(activeGroup, 'participants'),
        needs: selectedValues(activeGroup, 'needs'),
        mainReason: getField(activeGroup, 'mainReason'),
        level: getField(activeGroup, 'level'),
        format: getField(activeGroup, 'format'),
        urgency: getField(activeGroup, 'urgency'),
        availability: getField(activeGroup, 'availability'),
        notes: getField(activeGroup, 'notes')
      };
      data.recommendation = chooseRecommendation(data);
      var message = buildMessage(data);
      recommendationText.textContent = data.recommendation;
      messagePreview.value = message;
      updateSendLinks(message);
      resultPanel.classList.add('active');
      resultPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    if (messagePreview) {
      messagePreview.addEventListener('input', function () {
        updateSendLinks(messagePreview.value);
      });
    }

    var editAnswers = byId('editAnswers');
    if (editAnswers) {
      editAnswers.addEventListener('click', function () {
        if (resultPanel) resultPanel.classList.remove('active');
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function setupContactComposer() {
    var nameInput = byId('contactName');
    var messageInput = byId('contactMessage');
    var whatsapp = document.querySelector('[data-contact-whatsapp]');
    var email = document.querySelector('[data-contact-email]');
    if (!messageInput || !whatsapp || !email) return;

    function buildContactMessage() {
      var name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Not specified';
      var message = messageInput.value.trim() || 'Hello Deborah, I am interested in Business English training.';
      return 'Hello Deborah,\n\n' + message + '\n\nName: ' + name;
    }

    function refresh() {
      var message = buildContactMessage();
      whatsapp.href = 'https://wa.me/' + phoneNumber + '?text=' + encode(message);
      email.href = 'mailto:' + emailAddress + '?subject=Business%20English%20Training%20Enquiry&body=' + encode(message);
    }

    ['input', 'change'].forEach(function (eventName) {
      messageInput.addEventListener(eventName, refresh);
      if (nameInput) nameInput.addEventListener(eventName, refresh);
    });
    refresh();
  }

  setNav();
  setupQuestionnaire();
  setupContactComposer();
})();
