import EnquiryForm from '../components/booking/EnquiryForm.jsx'
import { contactInfo as c } from '../data/contactInfo.js'

function Contact() {
  return (
    <section className="container section contact">
      <div>
        <h1>Contact us</h1>
        <p>Send an enquiry and choose the date you would like to bring your bicycle in.</p>
        <p><strong>Demo form:</strong> nothing you enter is sent or stored.</p>
        <p>{c.phone}<br />{c.email}</p>
        <small>{c.note}</small>
      </div>
      <EnquiryForm />
    </section>
  )
}

export default Contact
