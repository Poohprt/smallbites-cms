"use client"

import { useState } from "react"

export function SubscribeForm() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return <p style={{ color: "#c95a41", fontWeight: 600 }}>You're in! Thanks for subscribing.</p>
  }

  return (
    <form
      className="subscribe-form"
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}
    >
      <input type="email" placeholder="your@email.com" required aria-label="Email address" />
      <button type="submit">Subscribe</button>
    </form>
  )
}
