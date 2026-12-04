import './Skeleton.css'

export function Skeleton({ width, height, borderRadius }) {
  return (
    <div className="skeleton" style={{ width, height, borderRadius }} />
  )
}
