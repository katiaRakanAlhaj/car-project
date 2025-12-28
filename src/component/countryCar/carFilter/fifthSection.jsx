import React, { useState, useEffect } from "react";
import Checkbox from "@mui/material/Checkbox";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useTranslation } from "react-i18next";

const FifthSection = ({ reset, carFilter, onAdditionalServicesChange, initialSelections = [] }) => {
  const { t } = useTranslation();
  const additionalServices = carFilter.additional_services || [];
  const [state, setState] = useState({});
  const {  i18n } = useTranslation();
  const currentLanguage = i18n.language; 
     const getLocalizedText = (textObject) => {
    if (!textObject) return '';
    return textObject[currentLanguage] || textObject.en || ''; // Fallback to English if current language not available
  };
  // Initialize checkboxes based on initial selections
  useEffect(() => {
    const initialState = {};
    additionalServices.forEach((item) => {
      initialState[item.id] = initialSelections.includes(item.id);
    });
 
    setState(initialState);
  }, [additionalServices, initialSelections]);

  const handleChange = (itemId) => {
    const newChecked = !state[itemId];
    setState((prev) => ({
      ...prev,
      [itemId]: newChecked,
    }));
    onAdditionalServicesChange(itemId, newChecked);
  };

  // Reset state on reset flag
  useEffect(() => {
    if (reset) {
      setState({});
    }
  }, [reset]);

  return (
    <div className="grid grid-cols-3 gap-x-10">
      <div>
        <FormControl component="fieldset" variant="standard">
          <FormLabel className="text-nowrap text-[#666666] font-[400] text-[0.8rem] leading-[1.5rem]" component="legend">
            <span className="text-[#666666] font-[700]">{t('Additional services')}</span>
          </FormLabel>
          <FormGroup>
            {additionalServices.map((item) => (
              <FormControlLabel
                key={item.id}
                control={
                  <Checkbox
                    color="success"
                    checked={state[item.id] || false}
                    onChange={() => handleChange(item.id)}
                  />
                }
                label={
                  <span
                    style={{ color: state[item.id] ? '#333333' : '#959595' }}
                    className="text-wrap text-[0.8rem] font-[400]"
                  >
                    {getLocalizedText(item.name)}
                  </span>
                }
              />
            ))}
          </FormGroup>
        </FormControl>
      </div>
    </div>
  );
};

export default FifthSection;
