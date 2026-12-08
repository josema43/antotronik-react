export const TeamCard = ({ name, role, email, avatar }) => {
  return (
    <div className="team-card">
      <img src={avatar} alt={`Foto de ${name}`} className="team-avatar" />
      <h4>{name}</h4>
      <p className="team-role">{role}</p>
      <a href={`mailto:${email}`} className="team-email">{email}</a>
    </div>
  );
};