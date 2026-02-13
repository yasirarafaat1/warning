export default function App() {
  return (
    <main className="page">
      <section className="card" aria-labelledby="status-title">
        <p className="eyebrow">Service Notice</p>
        <h1 id="status-title">Domain Suspended</h1>
        <p className="message">
          The website you are trying to reach was taken offline by the
          administrator or hosting provider.
        </p>
        <ul className="list">
          <li>Check your billing or compliance status with your host.</li>
          <li>Review your account status at Hostinger or your current provider.</li>
          <li>Need help? Contact the administrator to restore access.</li>
        </ul>
        <div className="stamp">Removed by Admin</div>
      </section>
      <footer className="footer">
        If you are the owner, please contact support to reactivate the domain.
      </footer>
    </main>
  )
}
