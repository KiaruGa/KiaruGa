function TechBadge({ name, iconUrl }) {
  return (
    <div className="tech-card" style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '60px',
      height: '50px',
      backgroundColor: '#21262d',
      border: '1px solid #30363d',
      borderRadius: '6px',
      marginRight: '10px',
      cursor: 'pointer',
      transition: 'border-color 0.2s'
    }}>
      {iconUrl ? (
        <img src={iconUrl} alt={name} style={{ width: '30px', height: '30px', objectFit: 'contain' }} />
      ) : (
        <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#c9d1d9' }}>{name}</span>
      )}
    </div>
  );
}

export default TechBadge;