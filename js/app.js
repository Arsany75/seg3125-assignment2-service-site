/* global React, ReactDOM */
(function () {
  'use strict';

  const e = React.createElement;
  const { useMemo, useState } = React;

  const categories = ['All', 'General', 'Cosmetic', 'Urgent', 'Family'];

  const services = [
    {
      id: 'family-checkup',
      icon: 'bi-clipboard2-pulse',
      title: 'Family dental checkup',
      category: 'Family',
      duration: '45 min',
      price: '$140-$220',
      description: 'A calm preventive visit for adults or children, including exam, cleaning discussion, and next-step guidance.'
    },
    {
      id: 'whitening',
      icon: 'bi-stars',
      title: 'Teeth whitening consult',
      category: 'Cosmetic',
      duration: '30 min',
      price: 'from $95',
      description: 'Compare whitening options, sensitivity risks, timeline, and expected results before committing to treatment.'
    },
    {
      id: 'root-canal',
      icon: 'bi-shield-plus',
      title: 'Root canal information visit',
      category: 'General',
      duration: '45 min',
      price: '$150 exam',
      description: 'Understand the procedure, price range, comfort options, and whether the tooth can be saved.'
    },
    {
      id: 'urgent-pain',
      icon: 'bi-lightning-charge',
      title: 'Urgent tooth pain appointment',
      category: 'Urgent',
      duration: 'same day',
      price: 'triage first',
      description: 'For swelling, sharp pain, broken tooth, or suspected infection. Prioritizes available emergency times.'
    },
    {
      id: 'child-cleaning',
      icon: 'bi-emoji-smile',
      title: 'Children cleaning',
      category: 'Family',
      duration: '30 min',
      price: '$95-$160',
      description: 'A friendly visit designed to reduce anxiety, explain each step, and build healthy habits early.'
    },
    {
      id: 'invisalign-screening',
      icon: 'bi-grid-3x3-gap',
      title: 'Clear aligner screening',
      category: 'Cosmetic',
      duration: '35 min',
      price: 'free consult',
      description: 'Check whether clear aligners are a realistic option and receive an estimated treatment path.'
    }
  ];

  const dentists = ['Dr. Leila Martin', 'Dr. Jonathan Lee', 'Dr. Mira Aziz'];
  const times = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

  const guideItems = {
    'root-canal': {
      label: 'Root canal',
      title: 'Root canal: clear explanation before booking',
      purpose: 'Save a tooth that is infected or badly damaged while reducing pain.',
      price: '$900-$1,600 after diagnosis',
      time: '1-2 visits',
      comfort: 'Local anesthesia + optional comfort planning',
      bullets: [
        'The dentist examines the tooth and may request an X-ray before confirming cost.',
        'The infected pulp is cleaned and the tooth is sealed to prevent reinfection.',
        'The final crown or restoration may be discussed separately depending on the tooth.'
      ]
    },
    whitening: {
      label: 'Whitening',
      title: 'Whitening: compare options and sensitivity risk',
      purpose: 'Improve tooth shade safely after checking enamel and gum health.',
      price: '$299-$499 depending on method',
      time: '30-60 min consult/treatment',
      comfort: 'Sensitivity screening included',
      bullets: [
        'The consultation explains realistic results based on current tooth shade.',
        'The dentist checks whether stains are external, internal, or treatment-resistant.',
        'The user receives aftercare advice to reduce sensitivity and preserve results.'
      ]
    },
    emergency: {
      label: 'Urgent pain',
      title: 'Urgent dental pain: triage first, then book fast',
      purpose: 'Help users with pain choose the right appointment without guessing.',
      price: 'Triage call + exam fee',
      time: 'Same day when available',
      comfort: 'Pain-level notes sent before visit',
      bullets: [
        'The booking flow asks for pain level and symptoms to prioritize the visit.',
        'The confirmation reminds users what to bring and when to call immediately.',
        'The site avoids promising treatment before diagnosis, which keeps information honest.'
      ]
    }
  };

  function Icon(props) {
    return e('i', { className: `bi ${props.name}`, 'aria-hidden': 'true' });
  }

  function scrollToId(id) {
    const node = document.getElementById(id);
    if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function Header() {
    const [open, setOpen] = useState(false);
    const link = (href, label) => e('a', { href, onClick: () => setOpen(false) }, label);
    return e('header', { className: 'site-nav' },
      e('div', { className: 'container nav-inner' },
        e('a', { className: 'brand', href: '#top', 'aria-label': 'Clarity Dental Studio home' },
          e('span', { className: 'brand-logo' }, e(Icon, { name: 'bi-gem' })),
          e('span', { className: 'brand-text' },
            e('strong', null, 'Clarity Dental Studio'),
            e('span', null, 'Service site prototype')
          )
        ),
        e('button', {
          className: 'mobile-menu-btn',
          type: 'button',
          onClick: () => setOpen(!open),
          'aria-label': 'Toggle navigation menu',
          'aria-expanded': open ? 'true' : 'false'
        }, e(Icon, { name: open ? 'bi-x-lg' : 'bi-list' })),
        e('nav', { className: `nav-links ${open ? 'open' : ''}`, 'aria-label': 'Main navigation' },
          link('#services', 'Services'),
          link('#guide', 'Treatment guide'),
          link('#booking', 'Book'),
          link('#contact', 'Contact'),
          e('a', { className: 'btn btn-primary btn-sm', href: '#booking', onClick: () => setOpen(false) }, 'Book now ', e(Icon, { name: 'bi-arrow-right' }))
        )
      )
    );
  }

  function Hero({ setSelectedService }) {
    const quick = [services[1], services[2], services[3]];
    return e('section', { className: 'hero', id: 'top' },
      e('div', { className: 'container' },
        e('div', { className: 'row align-items-center g-5' },
          e('div', { className: 'col-lg-7' },
            e('p', { className: 'kicker' }, '// UCD service site - high-fidelity prototype'),
            e('h1', { className: 'hero-title' }, 'Dental care that feels ', e('span', { className: 'accent-word' }, 'clear'), '.'),
            e('p', { className: 'hero-subtitle' }, 'Clarity Dental Studio helps patients understand services, compare appointment options, and book confidently. The design supports two user goals: family/cosmetic booking and urgent treatment information.'),
            e('div', { className: 'hero-actions' },
              e('a', { href: '#booking', className: 'btn btn-primary' }, 'Start booking ', e(Icon, { name: 'bi-calendar2-check' })),
              e('a', { href: '#guide', className: 'btn btn-outline-primary' }, 'Understand treatments ', e(Icon, { name: 'bi-info-circle' }))
            ),
            e('ul', { className: 'trust-row' },
              e('li', null, e(Icon, { name: 'bi-clock' }), ' Mon-Fri 8:00-18:00'),
              e('li', null, e(Icon, { name: 'bi-geo-alt' }), ' Downtown Ottawa'),
              e('li', null, e(Icon, { name: 'bi-shield-check' }), ' New patients welcome')
            )
          ),
          e('div', { className: 'col-lg-5' },
            e('aside', { className: 'hero-card', 'aria-label': 'Highlighted appointment options' },
              e('div', { className: 'clinic-photo' },
                e('span', { className: 'label' }, 'prototype preview'),
                e('h2', null, 'Choose a service, then reserve a time.')
              ),
              e('div', { className: 'quick-book' },
                quick.map((item) => e('button', {
                  key: item.id,
                  className: 'quick-row',
                  type: 'button',
                  onClick: () => { setSelectedService(item.id); scrollToId('booking'); }
                },
                  e('span', { className: 'quick-icon' }, e(Icon, { name: item.icon })),
                  e('span', null, e('strong', null, item.title), e('span', null, item.duration)),
                  e('span', { className: 'price-pill' }, item.price)
                ))
              )
            )
          )
        )
      )
    );
  }

  function Personas() {
    return e('section', { className: 'section section-alt', id: 'ucd' },
      e('div', { className: 'container' },
        e('div', { className: 'section-head' },
          e('div', null,
            e('span', { className: 'section-no' }, '01 / User-centered design'),
            e('h2', { className: 'section-title' }, 'Designed around two goals.')
          ),
          e('p', { className: 'section-lead' }, 'The prototype combines two persona paths: a calm family booking flow and a direct treatment-information flow for urgent dental concerns.')
        ),
        e('div', { className: 'persona-banner' },
          e('article', { className: 'persona-card' },
            e('h3', null, 'Sarah Thompson'),
            e('p', null, 'A detail-oriented parent who wants to book a family appointment and understand cosmetic options without feeling pressured.'),
            e('div', { className: 'mini-tags' }, e('span', null, 'Family-centric'), e('span', null, 'Anxiety-prone'), e('span', null, 'Moderately tech-savvy'))
          ),
          e('article', { className: 'persona-card' },
            e('h3', null, 'Daniel Moreau'),
            e('p', null, 'A busy professional with tooth pain who needs a clear explanation, transparent expectations, and the fastest reasonable appointment.'),
            e('div', { className: 'mini-tags' }, e('span', null, 'Time-sensitive'), e('span', null, 'Cost-aware'), e('span', null, 'High phone confidence'))
          )
        )
      )
    );
  }

  function Services({ selectedService, setSelectedService }) {
    const [filter, setFilter] = useState('All');
    const filtered = useMemo(() => services.filter((s) => filter === 'All' || s.category === filter), [filter]);
    return e('section', { className: 'section', id: 'services' },
      e('div', { className: 'container' },
        e('div', { className: 'section-head' },
          e('div', null,
            e('span', { className: 'section-no' }, '02 / Organization patterns'),
            e('h2', { className: 'section-title' }, 'Services users can scan fast.')
          ),
          e('p', { className: 'section-lead' }, 'Cards, badges, filters, icons, price ranges, and duration metadata organize information so users can compare services before booking.')
        ),
        e('div', { className: 'filter-bar', role: 'group', 'aria-label': 'Filter dental services by category' },
          categories.map((cat) => e('button', { key: cat, className: `filter-btn ${filter === cat ? 'active' : ''}`, type: 'button', onClick: () => setFilter(cat) }, cat))
        ),
        e('div', { className: 'row g-4' },
          filtered.map((item) => e('div', { className: 'col-md-6 col-lg-4', key: item.id },
            e('article', { className: `service-card ${selectedService === item.id ? 'selected' : ''}` },
              e('div', { className: 'service-top' },
                e('span', { className: 'service-icon' }, e(Icon, { name: item.icon })),
                e('span', { className: 'badge-soft' }, item.category)
              ),
              e('h3', null, item.title),
              e('p', null, item.description),
              e('div', { className: 'service-meta' }, e('span', null, item.duration), e('span', null, item.price)),
              e('button', { className: 'btn btn-soft mt-1', type: 'button', onClick: () => { setSelectedService(item.id); scrollToId('booking'); } }, 'Choose this service ', e(Icon, { name: 'bi-arrow-right' }))
            )
          ))
        )
      )
    );
  }

  function Guide({ setSelectedService }) {
    const [active, setActive] = useState('root-canal');
    const item = guideItems[active];
    return e('section', { className: 'section section-alt', id: 'guide' },
      e('div', { className: 'container' },
        e('div', { className: 'section-head' },
          e('div', null,
            e('span', { className: 'section-no' }, '03 / Information access'),
            e('h2', { className: 'section-title' }, 'Treatment information before commitment.')
          ),
          e('p', { className: 'section-lead' }, 'This section supports Daniel: before booking, he can understand a treatment, price uncertainty, time estimate, and next actions.')
        ),
        e('div', { className: 'guide-shell' },
          e('div', { className: 'guide-menu', role: 'tablist', 'aria-label': 'Treatment guide choices' },
            Object.keys(guideItems).map((key) => e('button', { key, type: 'button', className: `guide-tab ${active === key ? 'active' : ''}`, onClick: () => setActive(key), role: 'tab', 'aria-selected': active === key ? 'true' : 'false' }, guideItems[key].label))
          ),
          e('article', { className: 'guide-panel', role: 'tabpanel' },
            e('p', { className: 'kicker' }, 'plain-language guide'),
            e('h3', null, item.title),
            e('div', { className: 'info-grid' },
              e('div', { className: 'info-tile' }, e('span', null, 'Purpose'), e('strong', null, item.purpose)),
              e('div', { className: 'info-tile' }, e('span', null, 'Price expectation'), e('strong', null, item.price)),
              e('div', { className: 'info-tile' }, e('span', null, 'Typical time'), e('strong', null, item.time))
            ),
            e('p', { className: 'mb-0 text-muted' }, item.comfort),
            e('ul', { className: 'check-list' }, item.bullets.map((b) => e('li', { key: b }, e(Icon, { name: 'bi-check2-circle' }), e('span', null, b)))),
            e('button', { className: 'btn btn-primary mt-4', type: 'button', onClick: () => { setSelectedService(active === 'emergency' ? 'urgent-pain' : active); scrollToId('booking'); } }, 'Book related appointment ', e(Icon, { name: 'bi-calendar-plus' }))
          )
        )
      )
    );
  }

  function Booking({ selectedService, setSelectedService }) {
    const initialService = services.find((s) => s.id === selectedService) || services[0];
    const [dentist, setDentist] = useState(dentists[0]);
    const [date, setDate] = useState('2026-06-10');
    const [time, setTime] = useState('10:30 AM');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [newPatient, setNewPatient] = useState(true);
    const [notes, setNotes] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const service = services.find((s) => s.id === selectedService) || initialService;
    const completed = [selectedService, date && time, name && phone, submitted];

    function applyPersona(kind) {
      if (kind === 'sarah') {
        setSelectedService('whitening');
        setDentist('Dr. Leila Martin');
        setDate('2026-06-10');
        setTime('2:30 PM');
        setNotes('Interested in whitening options and a calm family-friendly visit.');
      } else {
        setSelectedService('urgent-pain');
        setDentist('Dr. Jonathan Lee');
        setDate('2026-06-08');
        setTime('9:00 AM');
        setNotes('Sharp tooth pain. Needs urgent assessment and price expectations.');
      }
      setSubmitted(false);
    }

    function submitBooking(event) {
      event.preventDefault();
      if (!name.trim() || !phone.trim()) {
        alert('Please enter a name and phone number so the clinic can confirm the booking.');
        return;
      }
      setSubmitted(true);
    }

    return e('section', { className: 'section', id: 'booking' },
      e('div', { className: 'container' },
        e('div', { className: 'section-head' },
          e('div', null,
            e('span', { className: 'section-no' }, '04 / Input + navigation patterns'),
            e('h2', { className: 'section-title' }, 'Interactive appointment flow.')
          ),
          e('p', { className: 'section-lead' }, 'The booking form uses service selection, radio-style time chips, dropdowns, text input, checkbox state, and a live confirmation summary.')
        ),
        e('div', { className: 'booking-layout' },
          e('form', { className: 'booking-card', onSubmit: submitBooking },
            e('div', { className: 'stepper', 'aria-label': 'Booking progress' },
              ['Service', 'Time', 'Patient', 'Confirm'].map((label, idx) => e('div', { key: label, className: `step ${completed[idx] ? 'active' : ''}` }, e('span', null, idx + 1), label))
            ),
            e('div', { className: 'persona-shortcuts', 'aria-label': 'Persona shortcuts for testing' },
              e('button', { type: 'button', className: 'btn btn-soft btn-sm', onClick: () => applyPersona('sarah') }, 'Use Sarah path'),
              e('button', { type: 'button', className: 'btn btn-warm btn-sm', onClick: () => applyPersona('daniel') }, 'Use Daniel path')
            ),
            e('div', { className: 'row g-3' },
              e('div', { className: 'col-md-12' },
                e('label', { className: 'form-label', htmlFor: 'serviceSelect' }, 'Service'),
                e('select', { className: 'form-select', id: 'serviceSelect', value: selectedService, onChange: (ev) => { setSelectedService(ev.target.value); setSubmitted(false); } },
                  services.map((s) => e('option', { key: s.id, value: s.id }, `${s.title} - ${s.price}`))
                )
              ),
              e('div', { className: 'col-md-6' },
                e('label', { className: 'form-label', htmlFor: 'dentistSelect' }, 'Preferred professional'),
                e('select', { className: 'form-select', id: 'dentistSelect', value: dentist, onChange: (ev) => { setDentist(ev.target.value); setSubmitted(false); } },
                  dentists.map((d) => e('option', { key: d }, d))
                )
              ),
              e('div', { className: 'col-md-6' },
                e('label', { className: 'form-label', htmlFor: 'dateSelect' }, 'Date'),
                e('input', { className: 'form-control', id: 'dateSelect', type: 'date', value: date, onChange: (ev) => { setDate(ev.target.value); setSubmitted(false); } })
              ),
              e('div', { className: 'col-md-12' },
                e('label', { className: 'form-label' }, 'Available times'),
                e('div', { className: 'time-grid', role: 'radiogroup', 'aria-label': 'Available appointment times' },
                  times.map((t) => e('button', { key: t, type: 'button', className: `time-chip ${time === t ? 'active' : ''}`, onClick: () => { setTime(t); setSubmitted(false); }, role: 'radio', 'aria-checked': time === t ? 'true' : 'false' }, t))
                )
              ),
              e('div', { className: 'col-md-6' },
                e('label', { className: 'form-label', htmlFor: 'nameInput' }, 'Patient name'),
                e('input', { className: 'form-control', id: 'nameInput', type: 'text', placeholder: 'Your full name', value: name, onChange: (ev) => { setName(ev.target.value); setSubmitted(false); } })
              ),
              e('div', { className: 'col-md-6' },
                e('label', { className: 'form-label', htmlFor: 'phoneInput' }, 'Phone number'),
                e('input', { className: 'form-control', id: 'phoneInput', type: 'tel', placeholder: '613-555-0123', value: phone, onChange: (ev) => { setPhone(ev.target.value); setSubmitted(false); } })
              ),
              e('div', { className: 'col-md-12' },
                e('div', { className: 'form-check' },
                  e('input', { className: 'form-check-input', id: 'newPatient', type: 'checkbox', checked: newPatient, onChange: (ev) => setNewPatient(ev.target.checked) }),
                  e('label', { className: 'form-check-label', htmlFor: 'newPatient' }, 'I am a new patient')
                )
              ),
              e('div', { className: 'col-md-12' },
                e('label', { className: 'form-label', htmlFor: 'notesInput' }, 'Notes for the clinic'),
                e('textarea', { className: 'form-control', id: 'notesInput', rows: 3, placeholder: 'Pain level, anxiety, child appointment, preferred language, etc.', value: notes, onChange: (ev) => { setNotes(ev.target.value); setSubmitted(false); } })
              ),
              e('div', { className: 'col-md-12' },
                e('button', { className: 'btn btn-primary w-100', type: 'submit' }, submitted ? 'Booking request prepared' : 'Prepare booking request', e(Icon, { name: submitted ? 'bi-check2-circle' : 'bi-arrow-right' }))
              )
            )
          ),
          e('aside', { className: 'summary-card', 'aria-live': 'polite' },
            e('p', { className: 'kicker' }, 'Live summary'),
            e('h3', null, 'Appointment request'),
            e('div', { className: 'summary-row' }, e('span', null, 'Service'), e('strong', null, service.title)),
            e('div', { className: 'summary-row' }, e('span', null, 'Price info'), e('strong', null, service.price)),
            e('div', { className: 'summary-row' }, e('span', null, 'Professional'), e('strong', null, dentist)),
            e('div', { className: 'summary-row' }, e('span', null, 'Date/time'), e('strong', null, `${date || 'Choose date'} at ${time}`)),
            e('div', { className: 'summary-row' }, e('span', null, 'Patient'), e('strong', null, name || 'Name required')),
            e('div', { className: 'summary-row' }, e('span', null, 'Status'), e('strong', null, newPatient ? 'New patient' : 'Returning patient')),
            submitted && e('div', { className: 'confirmation' },
              e('strong', null, 'Confirmation state shown.'),
              e('p', { className: 'mb-0' }, 'A clinic coordinator would now call ', name || 'the patient', ' at ', phone || 'the provided number', ' to finalize the appointment.')
            )
          )
        )
      )
    );
  }

  function Contact() {
    return e('section', { className: 'section section-alt', id: 'contact' },
      e('div', { className: 'container' },
        e('div', { className: 'section-head' },
          e('div', null,
            e('span', { className: 'section-no' }, '05 / Business information'),
            e('h2', { className: 'section-title' }, 'Contact and credibility.')
          ),
          e('p', { className: 'section-lead' }, 'The assignment requires the business name, service type, contact information, and designer information. They are visible here and in the site header/footer.')
        ),
        e('div', { className: 'contact-grid' },
          e('article', { className: 'contact-card' }, e(Icon, { name: 'bi-geo-alt' }), e('h3', null, 'Location'), e('p', null, '100 Laurier Ave W, Ottawa, ON'), e('a', { href: '#booking' }, 'Book before visiting')),
          e('article', { className: 'contact-card' }, e(Icon, { name: 'bi-telephone' }), e('h3', null, 'Phone'), e('p', null, '613-555-0182'), e('a', { href: 'tel:6135550182' }, 'Call clinic')),
          e('article', { className: 'contact-card' }, e(Icon, { name: 'bi-envelope' }), e('h3', null, 'Email'), e('p', null, 'hello@claritydental.example'), e('a', { href: 'mailto:hello@claritydental.example' }, 'Email questions'))
        ),
        e('div', { className: 'designer-strip' },
          e('span', null, e('strong', null, 'Designed by Arsany Dematry'), ' for SEG3125 Assignment 2.'),
          e('span', { className: 'mono' }, 'React + Bootstrap + UCD')
        )
      )
    );
  }

  function App() {
    const [selectedService, setSelectedService] = useState('family-checkup');
    return e(React.Fragment, null,
      e('a', { href: '#services', className: 'skip-link' }, 'Skip to services'),
      e(Header),
      e('main', null,
        e(Hero, { setSelectedService }),
        e(Personas),
        e(Services, { selectedService, setSelectedService }),
        e(Guide, { setSelectedService }),
        e(Booking, { selectedService, setSelectedService }),
        e(Contact)
      ),
      e('footer', { className: 'footer' },
        e('div', { className: 'container' },
          e('span', null, 'Clarity Dental Studio - fictional prototype for SEG3125.'),
          e('span', { className: 'mono' }, 'Assignment 2 / Service Business Site')
        )
      )
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(e(App));
})();
