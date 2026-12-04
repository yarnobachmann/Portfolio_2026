import WallBanner from '../../components/WallBanner'
import { getCovers } from '../../lib/cms/covers'

/** The portfolio's picture wall behind the login form. Only published covers are shown. */
export async function LoginWall() {
  return (
    <div className="login-wall">
      <WallBanner images={await getCovers()} />
    </div>
  )
}
