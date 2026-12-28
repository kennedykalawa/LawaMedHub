import { Building2, Truck } from '../../shared/icons.jsx';

export function QualityStandards() {
  return (
    <section className="standards-grid">
      <div className="cert-card">
        <Building2 size={24} color="var(--brand-blue)" />
        <h3 style={{ marginTop: '10px', marginBottom: '6px' }}>Built for Students, Practitioners &amp; Clinics</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Whether you are a medical student buying your first stethoscope, a practicing clinician,
          or a hospital outfitting a ward, LawaMedHub delivers mobile convenience with B2B contract support.
        </p>
      </div>

      <div className="cert-card">
        <Truck size={24} color="var(--brand-green-dark)" />
        <h3 style={{ marginTop: '10px', marginBottom: '6px' }}>Handled With Clinical Care</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Every item specifies its handling class — Standard Courier, Cold-Chain for reagents, or
          Heavy Freight for theatre &amp; ward equipment — with transparent live tracking.
        </p>
      </div>
    </section>
  );
}
