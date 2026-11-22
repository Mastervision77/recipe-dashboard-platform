import { ContactForm } from "../../DynamicContentPages/contact/components/contactStepper/ContactFormStepper";

export default function Contact() {
    return (
        <div className="space-y-6" dir="rtl">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">
                        إدارة محتوى الموقع
                    </h1>

                    <p className="text-gray-500">
                        إدارة وتحديث محتوى أقسام الموقع
                    </p>
                </div>





            </div>

<ContactForm />
        </div>


    )
}
