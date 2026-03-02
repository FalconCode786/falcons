const Navbar = () => (
  <nav className="bg-bloodRed p-4 flex justify-between items-center rounded-b-xl shadow-lg">
    <div className="text-xl font-bold">Haseeb.techs</div>
    <ul className="flex gap-6">
      <li><a href="/" className="hover:text-neonRed">Home</a></li>
      <li><a href="/projects" className="hover:text-neonRed">Projects</a></li>
      <li><a href="/testimonials" className="hover:text-neonRed">Testimonials</a></li>
    </ul>
  </nav>
);

export default Navbar;