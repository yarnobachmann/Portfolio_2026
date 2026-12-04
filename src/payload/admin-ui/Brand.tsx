/* eslint-disable @next/next/no-img-element */

/** The wolf instead of Payload's own marks, on the login screen and in the admin's menu. */
export function Logo() {
  return (
    <div className="brand">
      <img src="/assets/logo-wolf.png" alt="" />
      <p>My website</p>
      <h1>Welcome back</h1>
    </div>
  )
}

export function Icon() {
  return <img className="brand-icon" src="/assets/logo-wolf.png" alt="Home" />
}
