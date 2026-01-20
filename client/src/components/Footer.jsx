function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer>
      <p>&copy; {currentYear} DevOps Project | Managed by Terraform & Ansible</p>
      <p className="footer-note">Full-stack application powered by React & Node.js</p>
    </footer>
  )
}

export default Footer
