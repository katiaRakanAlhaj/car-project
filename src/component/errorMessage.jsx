import { useTranslation } from "react-i18next";
import { SiOpslevel } from "react-icons/si";

const ErrorMessage = ()=> {
    const {t} = useTranslation();
     const handleRetry = () => {
    window.location.reload();
  };
    return(
 <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center text-center">
        <div>
          <p className="lg:text-2xl font-bold text-[#333333]">
            <icon className="flex justify-center text-4xl mb-[1rem] text-primary">
              <SiOpslevel />
            </icon>
            {t('Oops')}
            <br />
            {t(`The page you're looking for has some errors. Please try again`)}
            <br />
            <button
              onClick={handleRetry}
              className="w-[8em] h-[3rem] bg-primary mt-[1rem] text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t('Try again')}
            </button>
          </p>
        </div>
      </div>
    )
}
export default ErrorMessage;