import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/details/group')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/details/group"!</div>
}
