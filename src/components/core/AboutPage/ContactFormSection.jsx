import ContactUsForm from '../../ContactPage/ContactUsForm';

const ContactFormSection = () => {
  return (
    <section className='mx-auto w-full max-w-3xl p-6 sm:p-8 lg:p-10'>
        <div className='mb-8 text-center'>
            <h1 className='text-3xl font-semibold text-richblack-5 sm:text-4xl'>
                Get in Touch
            </h1>
            <p className='mt-3 leading-7 text-richblack-300'>
                We’d love to hear from you. Please fill out this form.
            </p>
        </div>
        <div className='w-full'>
          <ContactUsForm />
        </div>
    </section>
  )
}

export default ContactFormSection;