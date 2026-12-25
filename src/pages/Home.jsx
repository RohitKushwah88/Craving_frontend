import cravings from "../assets/cravings1.jpg";
const Home = () => {
  return (
    <>
    <div className="h-[90vh] w-full border relative">
        <img src={cravings} alt=" hero img"  className="h-full  w-fit object-cover"/>

        <div className="absolute top-0 bg-black/20 w-full h-full flex justify-center items-center">
        
        </div>


    </div>
    </>
  )
}

export default Home