import { redirect } from 'next/navigation'

/** The admin's own start screen hands over to the dashboard. */
export function ToStudio(): never {
  redirect('/studio')
}
