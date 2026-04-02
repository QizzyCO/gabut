import React, { useEffect, useMemo, useRef, useState } from "react"

const menuItems = [
  { name: "Soto Ayam Original", price: "Rp 15.000", desc: "Kuah bening gurih, ayam suwir, taburan seledri segar." },
  { name: "Soto + Nasi", price: "Rp 18.000", desc: "Porsi lengkap soto ayam khas Semarang dengan nasi hangat." },
  { name: "Teh Hangat / Es Teh", price: "Rp 3.000 - Rp 6.000", desc: "Teh manis pas untuk menemani sarapan dan makan siang." },
]

const posts = [
  { title: "Rahasia Soto Ayam Semarang yang Autentik", text: "Racikan rempah tradisional, kuah yang dimasak perlahan, dan bahan segar setiap hari menjadi kunci rasa autentik yang konsisten.", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" },
  { title: "Kenapa Soto Ayam Cocok untuk Sarapan?", text: "Kuah hangat, porsi pas, dan rasa ringan membuat soto ayam menjadi pilihan ideal untuk memulai hari dengan nyaman.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80" },
  { title: "Kuliner Murah tapi Berkualitas di Karanganyar", text: "Harga terjangkau bukan berarti mengorbankan rasa. Soto Ayam Semarang Pak Wied hadir dengan kualitas bahan terbaik.", image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=800&q=80" },
]

const galleryImages = [
  "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80",
]

const testimonials = [
  { name: "Ayu", text: "Rasa sotonya konsisten enak, kuahnya hangat dan ringan. Selalu jadi pilihan sarapan!", rating: 5 },
  { name: "Budi", text: "Harga ramah kantong, porsi pas, pelayanan cepat. Recommended di Karanganyar.", rating: 4 },
  { name: "Rina", text: "Tempatnya nyaman untuk keluarga. Anak-anak suka soto dan es tehnya.", rating: 5 },
]

const stats = [
  { label: "Ulasan Pelanggan", suffix: "+", end: 352, prefix: "" },
  { label: "Rating Kepuasan", suffix: "⭐", end: 4.5, prefix: "" },
  { label: "Pelanggan Puas", suffix: "+", end: 1000, prefix: "" },
  { label: "Harga Terjangkau", suffix: "K", end: 25, prefix: "Rp 1–" },
]

const navItems = [["hero", "Beranda"], ["menu", "Menu"], ["about", "Tentang"], ["gallery", "Galeri"], ["blog", "Artikel"], ["testimoni", "Testimoni"], ["lokasi", "Lokasi"], ["kontak", "Kontak"]]

const App = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [lightbox, setLightbox] = useState(null)
  const [countValues, setCountValues] = useState(stats.map(() => 0))
  const hasCounted = useRef(false)
  const statsRef = useRef(null)

  const stars = useMemo(() => "⭐".repeat(testimonials[activeTestimonial].rating), [activeTestimonial])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 20)
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setProgress(maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0)
      const hero = document.getElementById("hero")
      if (hero) hero.style.transform = `translateY(${Math.min(y * 0.08, 30)}px)`
    }
    window.addEventListener("scroll", onScroll)
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length), 4200)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const animateValue = (idx, target, duration) => {
      let startTs = null
      const step = (timestamp) => {
        if (!startTs) startTs = timestamp
        const p = Math.min((timestamp - startTs) / duration, 1)
        const eased = 1 - (1 - p) ** 3
        setCountValues((prev) => {
          const next = [...prev]
          const current = target % 1 === 0 ? Math.round(target * eased) : Number((target * eased).toFixed(1))
          next[idx] = current
          return next
        })
        if (p < 1) window.requestAnimationFrame(step)
      }
      window.requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasCounted.current) {
        hasCounted.current = true
        stats.forEach((item, idx) => animateValue(idx, item.end, 1700 + idx * 200))
      }
    }, { threshold: 0.35 })

    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll(".reveal-section")
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.2 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    setMobileOpen(false)
  }

  const addRipple = (e) => {
    const button = e.currentTarget
    const circle = document.createElement("span")
    const diameter = Math.max(button.clientWidth, button.clientHeight)
    const radius = diameter / 2
    const rect = button.getBoundingClientRect()
    circle.style.width = circle.style.height = `${diameter}px`
    circle.style.left = `${e.clientX - rect.left - radius}px`
    circle.style.top = `${e.clientY - rect.top - radius}px`
    circle.classList.add("ripple")
    const ripple = button.getElementsByClassName("ripple")[0]
    if (ripple) ripple.remove()
    button.appendChild(circle)
  }

  return (
    <div className="bg-amber-50 text-slate-800 selection:bg-green-200/70">
      <div className="fixed left-0 top-0 z-[60] h-1 bg-green-600" style={{ width: `${progress}%` }} />
      <nav className={`fixed top-0 z-50 w-full transition-all ${scrolled ? "bg-white/80 shadow-md backdrop-blur-md" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <button onClick={() => scrollTo("hero")} className="text-left font-bold text-green-800">Soto Ayam <span className="text-yellow-600">Pak Wied</span></button>
          <div className="hidden gap-5 md:flex">{navItems.map(([id, label]) => <button key={id} onClick={() => scrollTo(id)} className="text-sm font-medium text-slate-700 transition hover:text-green-700">{label}</button>)}</div>
          <button className="rounded-lg border border-green-700 px-3 py-2 text-sm md:hidden" onClick={() => setMobileOpen((v) => !v)}>Menu</button>
        </div>
        {mobileOpen && <div className="space-y-1 border-t bg-white px-4 py-3 md:hidden">{navItems.map(([id, label]) => <button key={id} onClick={() => scrollTo(id)} className="block w-full rounded-md px-2 py-2 text-left hover:bg-amber-100">{label}</button>)}</div>}
      </nav>

      <header id="hero" className="relative overflow-hidden px-4 pb-16 pt-28 transition-transform duration-300 md:px-8 md:pt-36">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_#fef3c7,_#fffbeb_55%,_#ecfccb)]" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 inline-flex rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">Kuliner Khas Semarang</p>
            <h1 className="mb-4 text-3xl font-extrabold leading-tight text-slate-900 md:text-5xl">Soto Ayam Semarang Pak Wied – Lezat, Hangat, dan Autentik</h1>
            <p className="mb-8 text-slate-600">Nikmati soto ayam khas Semarang dengan rasa tradisional yang autentik dan harga terjangkau.</p>
            <div className="flex flex-wrap gap-3">
              <button onClick={(e) => { addRipple(e); scrollTo("menu") }} className="ripple-btn rounded-xl bg-green-700 px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-green-800">Lihat Menu</button>
              <a href="https://wa.me/6287836038487" target="_blank" rel="noreferrer" onClick={addRipple} className="ripple-btn rounded-xl border border-green-700 bg-white px-6 py-3 font-semibold text-green-700 transition hover:-translate-y-0.5 hover:bg-green-50">Pesan via WhatsApp</a>
            </div>
          </div>
          <div className="relative"><img loading="lazy" className="h-[420px] w-full rounded-3xl object-cover shadow-2xl ring-4 ring-white/70 transition duration-500 hover:scale-[1.02]" src="https://images.unsplash.com/photo-1526318896980-cf78c088247c?auto=format&fit=crop&w=1000&q=80" alt="Soto Ayam Semarang" /></div>
        </div>
      </header>

      <section className="reveal-section mx-auto max-w-6xl px-4 pb-8 md:px-8"><div className="grid gap-4 rounded-3xl bg-white p-6 shadow-lg md:grid-cols-3"><div><p className="text-sm text-slate-500">Rating</p><p className="text-xl font-bold text-yellow-600">4.5 ⭐ (352 ulasan)</p></div><div><p className="text-sm text-slate-500">Rentang Harga</p><p className="text-xl font-bold text-green-700">Rp 1.000 – Rp 25.000</p></div><div className="flex flex-wrap gap-2">{["Sarapan & makan siang favorit", "Cepat saji", "Teh enak"].map((tag) => <span key={tag} className="rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-800">{tag}</span>)}</div></div></section>
      <section ref={statsRef} className="reveal-section mx-auto max-w-6xl px-4 py-8 md:px-8"><div className="grid gap-4 md:grid-cols-4">{stats.map((item, idx) => <article key={item.label} className="rounded-2xl bg-white p-5 text-center shadow-md transition hover:-translate-y-1 hover:shadow-xl"><p className="text-3xl font-extrabold text-green-700">{item.prefix}{countValues[idx]}{item.suffix}</p><p className="mt-2 text-sm text-slate-600">{item.label}</p></article>)}</div></section>

      <section id="menu" className="reveal-section mx-auto max-w-6xl px-4 py-12 md:px-8"><h2 className="mb-6 text-2xl font-bold md:text-3xl">Menu Favorit</h2><div className="grid gap-5 md:grid-cols-3">{menuItems.map((item) => <article key={item.name} className="group rounded-2xl bg-white p-6 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-2xl"><p className="mb-2 text-lg font-bold text-slate-900">{item.name}</p><p className="mb-4 text-sm text-slate-600">{item.desc}</p><p className="font-semibold text-green-700">{item.price}</p><div className="mt-4 h-1 w-0 rounded bg-yellow-400 transition-all duration-300 group-hover:w-full" /></article>)}</div></section>
      <section id="about" className="reveal-section mx-auto max-w-6xl px-4 py-12 md:px-8"><div className="rounded-3xl bg-white p-7 shadow-lg"><h2 className="mb-3 text-2xl font-bold md:text-3xl">Tentang Kami</h2><p className="mb-4 text-slate-600">Soto Ayam Semarang Pak Wied menghadirkan cita rasa tradisional khas Semarang yang sudah jadi favorit warga lokal. Cocok untuk sarapan dan makan siang dengan suasana santai dan ramah keluarga.</p><ul className="grid gap-3 text-sm text-slate-700 md:grid-cols-3"><li className="rounded-xl bg-amber-50 p-3">✅ Nyaman & santai</li><li className="rounded-xl bg-amber-50 p-3">✅ Cocok untuk keluarga & anak-anak</li><li className="rounded-xl bg-amber-50 p-3">✅ Dine-in, take away, delivery</li></ul></div></section>
      <section id="gallery" className="reveal-section mx-auto max-w-6xl px-4 py-12 md:px-8"><h2 className="mb-6 text-2xl font-bold md:text-3xl">Galeri</h2><div className="grid grid-cols-2 gap-4 md:grid-cols-3">{galleryImages.map((img, i) => <button key={img} onClick={() => setLightbox(i)} className="overflow-hidden rounded-2xl shadow-md"><img loading="lazy" src={img} alt={`Galeri ${i + 1}`} className="h-44 w-full object-cover transition duration-500 hover:scale-110" /></button>)}</div></section>
      <section id="blog" className="reveal-section mx-auto max-w-6xl px-4 py-12 md:px-8"><h2 className="mb-6 text-2xl font-bold md:text-3xl">Artikel Kuliner</h2><div className="grid gap-5 md:grid-cols-3">{posts.map((post) => <article key={post.title} className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl"><img loading="lazy" src={post.image} alt={post.title} className="h-48 w-full object-cover" /><div className="p-5"><h3 className="mb-2 font-bold">{post.title}</h3><p className="mb-3 text-sm text-slate-600">{post.text}</p><button onClick={addRipple} className="ripple-btn rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800">Read more</button></div></article>)}</div></section>
      <section id="testimoni" className="reveal-section mx-auto max-w-4xl px-4 py-12 md:px-8"><h2 className="mb-6 text-center text-2xl font-bold md:text-3xl">Testimoni Pelanggan</h2><div className="rounded-3xl bg-white p-8 text-center shadow-lg transition-all duration-500"><p className="mb-2 text-yellow-500">{stars}</p><p className="mb-3 text-lg italic text-slate-700">“{testimonials[activeTestimonial].text}”</p><p className="font-semibold text-green-700">— {testimonials[activeTestimonial].name}</p><div className="mt-5 flex justify-center gap-2">{testimonials.map((_, idx) => <button key={idx} onClick={() => setActiveTestimonial(idx)} className={`h-2.5 w-2.5 rounded-full ${idx === activeTestimonial ? "bg-green-700" : "bg-slate-300"}`} />)}</div></div></section>
      <section id="lokasi" className="reveal-section mx-auto max-w-6xl px-4 py-12 md:px-8"><h2 className="mb-6 text-2xl font-bold md:text-3xl">Lokasi & Jam Buka</h2><div className="grid gap-5 md:grid-cols-2"><div className="rounded-2xl bg-white p-5 shadow-md"><p className="mb-3 font-semibold">Perumahan Klodran Indah Jl. Semeru No.C1/5, Karanganyar, Jawa Tengah</p><ul className="space-y-2 text-sm text-slate-600"><li>♿ Akses kursi roda tersedia</li><li>🅿️ Parkir tersedia di area sekitar</li><li>Sabtu – Senin: 06.30 – 14.00</li><li>Minggu: 06.30 – 14.00 (dapat berubah saat hari libur)</li><li>Hari lain: Tutup</li></ul></div><div className="overflow-hidden rounded-2xl shadow-md"><iframe title="Map Soto Ayam Semarang Pak Wied" src="https://www.google.com/maps?q=Perumahan+Klodran+Indah+Jl.+Semeru+No.C1%2F5,+Karanganyar,+Jawa+Tengah&output=embed" width="100%" height="100%" className="min-h-[280px] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div></section>
      <section id="kontak" className="reveal-section bg-green-900/95 px-4 py-12 text-white md:px-8"><div className="mx-auto max-w-6xl"><h2 className="mb-2 text-2xl font-bold md:text-3xl">Pesan Sekarang</h2><p className="mb-6 text-green-100">Hubungi kami via WhatsApp di 0878-3603-8487 untuk pemesanan cepat.</p><div className="mb-8 flex flex-wrap gap-3"><a href="https://wa.me/6287836038487" target="_blank" rel="noreferrer" onClick={addRipple} className="ripple-btn rounded-xl bg-yellow-400 px-6 py-3 font-semibold text-slate-900 hover:bg-yellow-300">Pesan Sekarang</a><a href="tel:+6287836038487" onClick={addRipple} className="ripple-btn rounded-xl border border-white/70 px-6 py-3 font-semibold hover:bg-white/10">Hubungi Kami</a></div><div className="flex flex-wrap gap-3 text-sm"><a className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20" href="https://www.instagram.com/sotoayamsemarang_pakwied/" target="_blank" rel="noreferrer">Instagram</a><a className="rounded-full bg-white/10 px-4 py-2 hover:bg-white/20" href="https://www.tiktok.com/@mantan.chef/video/7483731705166138631" target="_blank" rel="noreferrer">TikTok</a></div></div></section>
      <section className="reveal-section mx-auto max-w-6xl px-4 py-12 md:px-8"><h3 className="mb-5 text-xl font-bold">Layanan & Fasilitas</h3><div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">{["🍽️ Makan di tempat", "🥡 Bawa pulang", "🛵 Pesan antar", "🌿 Area duduk outdoor", "🚻 Toilet tersedia", "💵 Hanya tunai"].map((service) => <div key={service} className="rounded-xl bg-white p-4 shadow-sm">{service}</div>)}</div></section>
      <a href="https://wa.me/6287836038487" target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-50 rounded-full bg-green-600 px-5 py-3 font-bold text-white shadow-xl transition hover:scale-105 hover:bg-green-700">WhatsApp</a>
      {lightbox !== null && <button className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4" onClick={() => setLightbox(null)}><img src={galleryImages[lightbox]} alt="Preview galeri" className="max-h-[90vh] max-w-[90vw] rounded-2xl" /></button>}
    </div>
  )
}

export default App
