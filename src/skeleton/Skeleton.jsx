import './Skeleton.css'

export function Skeleton({ width, height, borderRadius, alignSelf, marginBottom }) {
  return (
    <div className="skeleton" style={{ width, height, borderRadius, alignSelf, marginBottom }} />
  )
}
