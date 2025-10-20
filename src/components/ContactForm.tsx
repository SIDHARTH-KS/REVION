export default function ContactForm() {
  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold">Contact</h2>
        <form className="mt-6 grid gap-4">
          <input className="border rounded-md px-3 py-2" placeholder="Your name" />
          <input className="border rounded-md px-3 py-2" placeholder="Email" />
          <textarea className="border rounded-md px-3 py-2" rows={4} placeholder="Message"></textarea>
          <button type="button" className="px-5 py-2 rounded-md bg-primary text-white w-fit">
            Send (demo)
          </button>
        </form>
      </div>
    </section>
  )
}
