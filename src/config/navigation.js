export const mainNav = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/services', label: 'Services', icon: 'services' },
  { to: '/projects', label: 'Projects', icon: 'projects' },
  { to: '/kik-farm', label: 'KIK Farm', icon: 'kik' },
  { to: '/stories', label: 'Stories', icon: 'stories' },
  { to: '/about', label: 'About', icon: 'people' },
  { to: '/contact', label: 'Contact', icon: 'contact' },
]

// Phone bottom bar: five shortcuts, everything else is in the Menu.
export const tabBar = ['/', '/services', '/projects', '/kik-farm', '/contact'].map((to) =>
  mainNav.find((item) => item.to === to),
)
