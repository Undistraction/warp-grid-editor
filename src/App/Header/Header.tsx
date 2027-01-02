import HeaderMenu from './HeaderMenu'

// -----------------------------------------------------------------------------
// URL
// -----------------------------------------------------------------------------

const LOGO_URL = `/logo/Logo-v2_Logo.svg`
const LOGO_W_ONLY_URL = `/logo/Logo-v2_Logo-w-only.svg`

// -----------------------------------------------------------------------------
// Exports
// -----------------------------------------------------------------------------

export default function Header() {
  return (
    <header className="flex flex-row items-start gap-2 pb-3 sm:gap-4">
      <h1
        data-tid="header-title"
        className="text-base font-bold"
      >
        <img
          src={LOGO_URL}
          className="relative hidden w-20 sm:block"
          alt="Warp Grid logo"
        />
        <img
          src={LOGO_W_ONLY_URL}
          className="w-5 sm:hidden"
          alt="Warp Grid logo"
        />
      </h1>
      <HeaderMenu />
    </header>
  )
}
