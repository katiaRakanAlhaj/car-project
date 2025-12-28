import React from 'react';
import { Link } from 'react-router-dom';
import useFetchData from '../../hooks/useFetchData';
import Loader from "../../component/loader/loader";
import { IoMdClose } from 'react-icons/io';
const PlaceInCountry = ({ isOpen, onClose, countryId, cityId }) => {
  if (!isOpen) return null;
  const { data: categoryData , isLoading:categoryDataLoading } = useFetchData("destinationCategories");
  if (categoryDataLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
        <Loader />
      </div>
    );
  }
  
  const handleClose = () => {
 onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
  
      <div className="bg-[#ffffffcc] relative rounded-lg p-4 w-11/12 md:w-[60%] lg:h-[60vh] h-[95vh]  md:h-[100%] flex items-center overflow-auto px-[4rem]">
      <icon
            onClick={handleClose}
            className="text-[white] absolute top-2 cursor-pointer  right-2 text-3xl z-50"
          >
            <IoMdClose />
          </icon>
        <div className="grid lg:grid-cols-3  md:grid-cols-2 gap-2 w-full gap-y-10">
      
          {categoryData?.data?.map((category) => (
            <Link 
            to={`/destinations/${countryId}/${cityId}/${category.id}`}
              key={category?.id}
              className="relative cursor-pointer transition-transform duration-300 delay-100 hover:scale-110"
            >
              {/* Display the first image of the category */}
              {category.images.length > 0 && (
                <img
                  className='lg:w-[14rem] lg:h-[14rem] md:w-[10rem] md:h-[10rem] sm:w-[8rem] h-[8rem] bg-cover transition-transform duration-300 delay-100'
                  src={category.images[0].image_url} // Get the first image URL
                  alt={category.name} // Use category name as alt text
                />
              )}
              <div className='absolute w-full h-[3rem] left-0 right-0 bottom-[-1.5rem] flex flex-col items-center justify-center'>
                <img
                  className='w-full h-full object-cover -rotate-3'
                  src={category.images[1]?.image_url} // Optionally display the second image as an icon
                  alt="Mandel"
                />
                <p className='absolute text-[1.8rem] leading-[2.8rem] text-[#333333] font-[700] -rotate-3'>{category.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
export default PlaceInCountry;