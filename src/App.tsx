import { useState } from 'react'
import './index.css'

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const items = ["Michael", "James"	,"John","David","Robert","William",	"Christopher","Mary",	"Joseph",	"Daniel","Matthew",	"Thomas	",
"Richard","Jennifer","Anthony",	"Charles","Joshua", "Elizabeth",	"Andrew",	"Mark",	"Linda","Steven",	"Kevin","Brian", 	"Patricia", "Jessica",	"Jason","Ryan","Jacob","Timothy"];
const itemsPerPage = 5;

const startIndex = (currentPage - 1) * itemsPerPage;
const endIndex = startIndex + itemsPerPage;
const currentItems = items.slice(startIndex, endIndex);

const totalPages = Math.ceil(items.length / itemsPerPage);

const goToPage = (page: number) => {
  if(page >= 1 && page <= totalPages) {
    setCurrentPage(page);
  }
}

return (
   <div className='min-h-screen flex justify-center items-center p-4 bg-gradient-to-br from-blue-400 to-purple-400'>
      <div className='w-full max-w-md bg-white/50 backdrop-blur-2xl rounded-2xl shadow-2xl p-6 space-y-4'>
         {/* Title */}
        <h2 className='text-3xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500  bg-clip-text text-transparent text-center  mb-6'>Employee Names</h2>

        <ul className=' space-y-3 mb-6'>
          {currentItems.map((item,index) => (
            <li key={index} className='bg-gray-300 text-g0ray-700 py-2 px-4 rounded-lg text-center shadow-2xl hover:bg-gray-100  transition-all'>{item}

            </li>
          ))}
          </ul>
          <div className='flex justify-center items-center gap-2'>
            <button onClick={() => goToPage(currentPage -1)}
              disabled={currentPage === 1} 
              className={`px-3 py-2 rounded-md text-sm font-semibold transition-all  ${currentPage === 1 ?
               "text-gray-400 bg-gray-100 cursor-not-allowed" : "bg-blue-500 text-white hover:bg-blue-600  cursor-pointer hover:scale-105"}`}>Prev</button>
               
               {[...Array(totalPages)].map((_,index) => (
                <button key={index}
                onClick={()=> goToPage(index+1)}
                className={`px-3 py-2 rounded-md cursor-pointer text-sm font-semibold tranition-all hover:scale-105 ${currentPage === index + 1 ? "bg-blue-600 text-white shadow-md": "bg-gray-100 text-gray-600 hover:bg-blue-100"}`}
                >{index+1}

                </button>

               ))}

                <button onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-3 py-2 rounded-md text-sm font-semibold transition-all  hover:scale-105 ${currentPage === totalPages ?
               "text-gray-400 bg-gray-100 cursor-not-allowed" : "bg-blue-500 text-white cursor-pointer hover:bg-blue-600"}`}>Next</button>

               
          </div>
        </div>
        </div>
 
)
}

export default App;