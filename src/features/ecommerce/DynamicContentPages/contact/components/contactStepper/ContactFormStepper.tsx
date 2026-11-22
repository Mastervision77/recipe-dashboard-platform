import { useEffect, useMemo, useState } from "react";
import { Formik, Form, setNestedObjectValues, yupToFormErrors } from "formik";
import * as Yup from "yup";


import type { ContactData } from "../../types/contact.types";
import { contactStepSchemas } from "../../schema/contact.schema";
import { contactInitialValues, mapContactToForm } from "../../utils/contact.utils";
import { BasicStep } from "../contactSteps/BasicStep";
import { SocialStep } from "../contactSteps/SocialStep";
import { FormTitleStep } from "../contactSteps/FormTitleStep";
import { MapStep } from "../contactSteps/MapStep";
import { Stepper } from "../../../../../informative-website/components/stepper/Stepper";
import { Button } from "../../../../../../shared/components/Button/Button";
import { useContactQuery, useSaveContact } from "../../api/contact.api";

const steps = [
  { id: "basic", label: "المعلومات الأساسية" },
  { id: "social", label: "وسائل التواصل" },
  { id: "form", label: "نموذج التواصل" },
  { id: "map", label: "الخريطة" },
];

const stepComponents = [BasicStep, SocialStep, FormTitleStep, MapStep];

// بتفحص خطوة واحدة بالـ schema بتاعها وترجع الأخطاء ({} لو مفيش)
const validateStep = async (stepIndex: number, values: ContactData) => {
  try {
    await contactStepSchemas[stepIndex].validate(values, { abortEarly: false });
    return {};
  } catch (err) {
    if (err instanceof Yup.ValidationError) {
      return yupToFormErrors<ContactData>(err);
    }
    throw err;
  }
};

export function ContactForm() {
  const { data, isLoading } = useContactQuery();

  // أول record = الموجود (تعديل)، ولو مفيش => إنشاء
  const record = data?.data?.[0];
  const { mutateAsync, isPending } = useSaveContact(record?.id);

  const initialValues = useMemo(
    () => (record ? mapContactToForm(record) : contactInitialValues()),
    [record],
  );

  const [currentStep, setCurrentStep] = useState(0);
  const [openStep, setOpenStep] = useState(0);

  useEffect(() => {
    setOpenStep(currentStep);
  }, [currentStep]);

  const next = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setCurrentStep((s) => Math.max(s - 1, 0));

  if (isLoading) return null;

  return (
    <Formik<ContactData>
      initialValues={initialValues}
      enableReinitialize
      validationSchema={contactStepSchemas[currentStep]}
      onSubmit={() => {}}
    >
      {({ values, setErrors, setTouched }) => {
        // يظهر الأخطاء في الحقول (errors + touched من غير re-validate)
        const showErrors = (errors: object) => {
          setErrors(errors);
          setTouched(setNestedObjectValues(errors, true), false);
        };

        const handleNext = async () => {
          const errors = await validateStep(currentStep, values);

          if (Object.keys(errors).length > 0) {
            showErrors(errors);
            return;
          }

          next();
        };

        const handleSave = async () => {
          // نفحص كل الخطوات بالترتيب، ونقف عند أول خطوة فيها خطأ
          for (let i = 0; i < contactStepSchemas.length; i++) {
            const errors = await validateStep(i, values);

            if (Object.keys(errors).length > 0) {
              setCurrentStep(i); // يفتح الخطوة (الـ useEffect بيظبط openStep)
              showErrors(errors);
              return; // مفيش إرسال للباك
            }
          }

          await mutateAsync(values);
        };

        return (
          <Form dir="rtl" className="flex flex-1 flex-col">
            <Stepper
              steps={steps}
              currentStep={currentStep}
              openStep={openStep}
              onStepClick={setOpenStep}
            >
              {(i) => {
                const StepComponent = stepComponents[i];
                return <StepComponent />;
              }}
            </Stepper>

            <div className="sticky bottom-0 z-10 mt-auto flex justify-end gap-3 border-t border-gray-200 bg-white py-3">
              {currentStep > 0 && (
                <Button type="button" onClick={back} disabled={isPending}>
                  السابق
                </Button>
              )}

              {currentStep < steps.length - 1 && (
                <Button
                  type="button"
                  onClick={handleNext}
                  disabled={isPending}
                  className="rounded bg-gray-600 px-6 py-2 text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  التالي
                </Button>
              )}

              <Button
                type="button"
                onClick={handleSave}
                disabled={isPending}
                className="rounded bg-teal-700 px-6 py-2 text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "جاري الحفظ..." : "حفظ"}
              </Button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
}
