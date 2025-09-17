import { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import DoctorCard from "../../components/DoctorCard";

const DoctorsList = () => {
  const { doctors, aToken, getAllDoctors, loading } = useContext(AdminContext);

  useEffect(() => {
    getAllDoctors();
  }, [aToken]);

  return (
    <div className="m-5 max-h-[90vh] overflow-y-scroll">
      <h1 className="text-lg font-medium">All Doctors</h1>
      <div className="w-full flex flex-wrap gap-4 pt-5 gap-y-6">
        {loading ? (
          <div className="w-full text-center py-8">
            <p className="text-gray-500">Loading doctors...</p>
          </div>
        ) : doctors && doctors.length > 0 ? (
          doctors.map((doctor, index) => (
            <DoctorCard key={index} doctor={doctor} />
          ))
        ) : (
          <div className="w-full text-center py-8">
            <p className="text-gray-500">No doctors found. Please add some doctors first.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorsList;
