import React, { useState, useEffect } from "react";
import Checkbox from "@mui/material/Checkbox";
import FormLabel from "@mui/material/FormLabel";
import FormControl from "@mui/material/FormControl";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useTranslation } from "react-i18next";
const FirstSection = ({ reset, carFilter, onInsuranceChange, onGearBoxChange, onDepositChange, onPaymentChange, initialSelections }) => {
  const [state, setState] = useState({});
  const [options, setOptions] = useState([]);

  const { t, i18n } = useTranslation();
  const currentLanguage = i18n.language; 
   // Helper function to get the correct language property
  const getLocalizedText = (textObject) => {
    if (!textObject) return '';
    return textObject[currentLanguage] || textObject.en || ''; // Fallback to English if current language not available
  };
  useEffect(() => {
    if (!carFilter) return;

    const gearBoxes = carFilter.gear_boxes || [];
    const insuranceTypes = carFilter.insurance_types || [];
    const depositMethods = carFilter.depositMethods || [];
    const paymentMethods = carFilter.paymentMethods || [];

    const newOptions = [
      {
        title: t('Gear Box'),
        items: gearBoxes.map((box) => ({
          id: `gear_${box.id}`,
          label: getLocalizedText(box.name),
          originalId: box.id
        })),
      },
      {
        title: t('Insurance'),
        items: insuranceTypes.map((insurance) => ({
          id: `insurance_${insurance.id}`,
          label: getLocalizedText(insurance.insurance_type),
          originalId: insurance.id
        })),
      },
      {
        title: t('deposit'),
        items: depositMethods.map((deposit) => ({
          id: `deposit_${deposit.id}`,
          label: getLocalizedText(deposit.name),
          originalId: deposit.id
        })),
      },
      {
        title: t('payment'),
        items: paymentMethods.map((payment) => ({
          id: `payment_${payment.id}`,
          label: getLocalizedText(payment.name),
          originalId: payment.id
        })),
      },
    ];

    setOptions(newOptions);

    // Initialize state based on initialSelections
    const initialState = {};
    newOptions.forEach((option, sectionIndex) => {
      option.items.forEach((item) => {
        let isChecked = false;
        if (sectionIndex === 0) { // Gear Box
          isChecked = initialSelections?.gearBoxIds?.includes(item.originalId) || false;
        } else if (sectionIndex === 1) { // Insurance
          isChecked = initialSelections?.insuranceIds?.includes(item.originalId) || false;
        } else if (sectionIndex === 2) { // Deposit
          isChecked = initialSelections?.despositIds?.includes(item.originalId) || false;
        } else if (sectionIndex === 3) { // Payment
          isChecked = initialSelections?.paymentIds?.includes(item.originalId) || false;
        }
        initialState[item.id] = isChecked;
      });
    });

    setState(initialState);
  }, [carFilter, initialSelections, reset]);

  const handleChange = (itemId, originalId, sectionIndex) => {
    const isChecked = !state[itemId];
    setState(prev => ({ ...prev, [itemId]: isChecked }));

    if (sectionIndex === 0) { // Gear Box
      onGearBoxChange(originalId, isChecked);
    } else if (sectionIndex === 1) { // Insurance
      onInsuranceChange(originalId, isChecked);
    } else if (sectionIndex === 2) { // Deposit
      onDepositChange(originalId, isChecked);
    } else if (sectionIndex === 3) { // Payment
      onPaymentChange(originalId, isChecked);
    }
  };

  return (
    <div className="grid lg:grid-cols-4 gap-x-8 md:grid-cols-5 grid-cols-2">
      {options.map((option, sectionIndex) => (
        <div key={sectionIndex}>
          <FormControl component="fieldset" variant="standard">
            <FormLabel className="text-nowrap text-[0.8rem]" component="legend">
              <span className="font-[700] text-[#666666]">

                {option.title}
              </span>
            </FormLabel>
            <FormGroup>
              {option.items.map((item) => (
                <FormControlLabel
                  key={item.id}
                  control={
                    <Checkbox
                      color="success"
                      checked={state[item.id] || false}
                      onChange={() => handleChange(item.id, item.originalId, sectionIndex)}
                    />
                  }
                  label={
                    <span
                      style={{ color: state[item.id] ? '#333333' : '#959595' }}
                      className="text-wrap text-[0.8rem] font-[400]"
                    >
                      {item.label}
                    </span>
                  }
                />
              ))}
            </FormGroup>
          </FormControl>
        </div>
      ))}
    </div>
  );
};

export default FirstSection;