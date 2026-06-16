import './globals.css'

export const metadata = {
  title: '经典电影',
  description: '发现经典电影的魅力',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
