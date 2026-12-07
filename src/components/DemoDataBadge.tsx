import { Badge } from '@/components/ui/badge'
import { config } from '@/lib/config'

export function DemoDataBadge() {
  if (!config.useMockApi) return null
  return (
    <Badge variant="neutral" title="This content comes from the mock API layer, not real platform data.">
      Sample data
    </Badge>
  )
}
