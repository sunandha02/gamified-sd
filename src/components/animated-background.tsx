export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-gradient-to-br from-blue-100 via-pink-50 to-yellow-50 animate-gradient-animation" style={{backgroundSize: '200% 200%'}}>
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>
      <div className="shape shape3"></div>
      <div className="shape shape4"></div>
    </div>
  )
}
