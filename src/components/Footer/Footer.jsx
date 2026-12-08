import { TeamCard } from './TeamCard';
import './Footer.css';

const teamMembers = [
  {
    id: 1,
    name: 'Ana García',
    role: 'Frontend Developer',
    email: 'ana@antotronik.com',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    id: 2,
    name: 'Carlos Ruiz',
    role: 'Backend Developer',
    email: 'carlos@antotronik.com',
    avatar: 'https://i.pravatar.cc/150?img=3'
  },
  {
    id: 3,
    name: 'Lucía Méndez',
    role: 'UX/UI Designer',
    email: 'lucia@antotronik.com',
    avatar: 'https://i.pravatar.cc/150?img=5'
  }
];

export const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <section className="company-info">
          <h3>Sobre Antotronik</h3>
          <p>
            Desarrollamos soluciones digitales a medida con foco en rendimiento,
            accesibilidad y experiencia de usuario.
          </p>
          <p className="company-address">Av. Colón 1234, Córdoba, Argentina</p>
        </section>

        <section className="team-section">
          <h3>Nuestro Equipo</h3>
          <div className="team-grid">
            {teamMembers.map((member) => (
              <TeamCard
                key={member.id}
                name={member.name}
                role={member.role}
                email={member.email}
                avatar={member.avatar}
              />
            ))}
          </div>
        </section>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Antotronik. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};