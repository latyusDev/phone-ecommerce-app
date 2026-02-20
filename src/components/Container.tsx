
const Container = ({children}:{children:React.ReactNode}) => {
  return (
    <div className="max-w-480 mx-auto xl:px-20 md:px-2 px-4 ">
        {children}
    </div>
  )
}

export default Container