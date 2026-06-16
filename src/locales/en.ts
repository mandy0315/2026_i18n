export const messages = {
  nav: {
    home: 'Home',
    about: 'About',
    contact: 'Contact',
  },
  home: {
    title: 'Welcome to My Website',
    subtitle: 'A Vue 3 sample project with multilingual support',
    description: 'Built with Vue Router, Vue I18n, and Tailwind CSS',
    cta: {
      about: 'Learn More',
      contact: 'Contact Us',
    },
  },
  about: {
    title: 'About Us',
    description: 'We are a passionate development team dedicated to creating excellent web experiences.',
    mission: 'Our Mission',
    missionText: 'To deliver intuitive, beautiful, and accessible web applications.',
    values: 'Core Values',
    valueItems: {
      quality: 'Quality First',
      qualityText: 'Every line of code is crafted with care.',
      innovation: 'Continuous Innovation',
      innovationText: 'Embracing new technology to push boundaries.',
      teamwork: 'Teamwork',
      teamworkText: 'Growing together, moving forward as one.',
    },
  },
  contact: {
    title: 'Contact Us',
    subtitle: "Have a question or idea? We'd love to hear from you!",
    name: 'Name',
    email: 'Email',
    message: 'Message',
    submit: 'Submit',
    placeholder: {
      name: 'Enter your name',
      email: 'Enter your email address',
      message: 'Enter your message here',
    },
  },
} as const
