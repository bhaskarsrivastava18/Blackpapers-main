"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { X, Send, Mail, MapPin, Phone, Check, ChevronDown } from "lucide-react"
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'

// Types
interface Service {
  id: string
  name: string
  type: string
}

interface FormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
  mailType: string
  selectedServices: string[]
}

interface GlobalModalState {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const globalModalState: GlobalModalState = {
  isOpen: false,
  setIsOpen: (open: boolean) => { },
}

export function useContactModal() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    globalModalState.setIsOpen = setIsOpen
    globalModalState.isOpen = isOpen
  }, [isOpen])

  return {
    isOpen,
    openModal: () => setIsOpen(true),
    closeModal: () => setIsOpen(false),
  }
}

export function openContactModal() {
  globalModalState.setIsOpen(true)
}

// Services data
const services: Service[] = [
  { id: "minor-category", name: "Minor Category", type: "service" },
  { id: "business-registration", name: "Business Registration", type: "service" },
  { id: "ngo-trust", name: "NGO / Trust", type: "service" },
  { id: "global-incorporation", name: "Global Incorporation", type: "service" },
  { id: "industry-setup", name: "Industry Setup", type: "service" },
  { id: "government-licenses", name: "Government Licenses", type: "service" },
  { id: "government-registration", name: "Government Registration", type: "service" },
  { id: "iso-certifications", name: "ISO Certifications", type: "service" },
  { id: "fssai-eating-license", name: "Fssai & Eating License", type: "service" },
  { id: "trademarks-india", name: "Trademarks India", type: "service" },
  { id: "automation", name: "Automation", type: "service" },
  { id: "international-tm", name: "International TM", type: "service" },
  { id: "designs", name: "Designs", type: "service" },
  { id: "gi", name: "GI", type: "service" },
  { id: "copyright", name: "Copyright", type: "service" },
  { id: "patent", name: "Patent", type: "service" },
  { id: "advisory", name: "Advisory", type: "service" },
  { id: "compliances-secretarial", name: "Compliances-Secretarial", type: "service" },
  { id: "compliances-tax-filing", name: "Compliances-Tax Filing", type: "service" },
  { id: "accounting-cfo", name: "Accounting & CFO", type: "service" },
  { id: "contracts-agreements", name: "Contracts & Agreements", type: "service" },
  { id: "other-legal-services", name: "Other Legal Services", type: "service" },
  { id: "convert-your-business", name: "Convert Your Business", type: "service" },
  { id: "rbi", name: "RBI", type: "service" },
  { id: "sebi", name: "SEBI", type: "service" },
  { id: "irda", name: "IRDA", type: "service" },
  { id: "cdsco", name: "CDSCO", type: "service" },
  { id: "bis", name: "BIS", type: "service" },
  { id: "fema", name: "FEMA", type: "service" },
  { id: "legal-metrology", name: "Legal Metrology", type: "service" },
  { id: "telecom", name: "Telecom", type: "service" },
  { id: "pollution-noc", name: "Pollution NOC", type: "service" },
  { id: "e-waste-management", name: "E-Waste Management", type: "service" },
  { id: "plastic-waste-management", name: "Plastic Waste Management", type: "service" },
  { id: "hazardous-waste-management", name: "Hazardous Waste Management", type: "service" },
  { id: "battery-waste-management", name: "Battery Waste Management", type: "service" },
  { id: "environmental-licensing", name: "Environmental Licensing", type: "service" },
  { id: "environmental-advisory", name: "Environmental Advisory", type: "service" },
  { id: "eia", name: "EIA", type: "service" },
  { id: "environmental-industry", name: "Environmental Industry", type: "service" },
  { id: "environment-impact-assessment", name: "Environment Impact Assessment (EIA)", type: "service" }
]

export default function ContactModal() {
  const { isOpen, closeModal } = useContactModal()
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    mailType: "Service",
    selectedServices: [],
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [phoneError, setPhoneError] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)
  const [language, setLanguage] = useState<'en' | 'hi'>('en')
  const [serviceInput, setServiceInput] = useState<string>("")
  const [filteredServices, setFilteredServices] = useState<Service[]>([])
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false)

  const ensureBottomVisible = React.useCallback(() => {
    const el = document.querySelector('[data-slot="dialog-content"]') as HTMLElement | null
    if (!el) return
    try {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    } catch {
      el.scrollTop = el.scrollHeight
    }
  }, [])

  // Filter services based on input
  useEffect(() => {
    if (serviceInput.trim() === "") {
      setFilteredServices([])
      setShowSuggestions(false)
    } else {
      const filtered = services.filter(service =>
        service.name.toLowerCase().includes(serviceInput.toLowerCase()) &&
        !formData.selectedServices.includes(service.id)
      )
      setFilteredServices(filtered)
      setShowSuggestions(true)
    }
  }, [serviceInput, formData.selectedServices])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }

    const processedValue = name === 'name'
      ? value.replace(/\b\w/g, char => char.toUpperCase())
      : value;

    setFormData(prev => ({
      ...prev,
      [name]: processedValue,
    }))
  }

  const handleServiceSelect = (service: Service) => {
    if (!formData.selectedServices.includes(service.id)) {
      setFormData(prev => ({
        ...prev,
        selectedServices: [...prev.selectedServices, service.id]
      }))
    }
    setServiceInput("")
    setShowSuggestions(false)
  }

  const handleCustomService = () => {
    if (serviceInput.trim() && !formData.selectedServices.includes(serviceInput.trim())) {
      setFormData(prev => ({
        ...prev,
        selectedServices: [...prev.selectedServices, serviceInput.trim()]
      }))
      setServiceInput("")
      setShowSuggestions(false)
    }
  }

  const removeSelectedService = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.filter(id => id !== serviceId)
    }))
  }

  useEffect(() => {
    let newSubject = ""

    if (formData.selectedServices.length > 0) {
      const selectedServiceNames = formData.selectedServices.map(serviceId => {
        const item = services.find(s => s.id === serviceId)
        return item?.name || serviceId
      })

      if (language === 'en') {
        newSubject = `I am query for these services: ${selectedServiceNames.join(', ')}`
      } else {
        newSubject = `मैं इन सेवाओं के लिए पूछताछ कर रहा हूँ: ${selectedServiceNames.join(', ')}`
      }
    }

    setFormData(prev => (prev.subject === newSubject ? prev : { ...prev, subject: newSubject }))
  }, [formData.selectedServices, language])

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    if (!phone) return false;
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      return false;
    }
    const phoneRegex = /^\+[1-9]\d{6,14}$/;
    return phoneRegex.test(phone);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}
    let isValid = true

    document.querySelectorAll('.error-message').forEach(el => el.remove())
    document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'))

    if (!formData.name.trim()) {
      showError('name', language === 'en' ? 'Name is required' : 'नाम आवश्यक है')
      isValid = false
    }

    if (!formData.email) {
      showError('email', language === 'en' ? 'Email is required' : 'ईमेल आवश्यक है')
      isValid = false
    } else if (!validateEmail(formData.email)) {
      showError('email', language === 'en' ? 'Please enter a valid email' : 'कृपया मान्य ईमेल दर्ज करें')
      isValid = false
    }

    if (!formData.phone) {
      const msg = language === 'en' ? 'Phone number is required' : 'फोन नंबर आवश्यक है'
      setPhoneError(msg)
      isValid = false
    } else if (!validatePhone(formData.phone)) {
      const msg = language === 'en'
        ? 'Please enter a valid international phone number (e.g., +911234567890)'
        : 'कृपया मान्य अंतरराष्ट्रीय फोन नंबर दर्ज करें (जैसे, +911234567890)'
      setPhoneError(msg)
      isValid = false
    } else {
      setPhoneError("")
    }

    if (formData.selectedServices.length === 0) {
      showError('services', language === 'en' ? 'Please select at least one service' : 'कृपया कम से कम एक सेवा चुनें')
      isValid = false
    }

    // const wordCount = formData.message.trim() ? formData.message.trim().split(/\s+/).length : 0
    // if (wordCount < 8) {
    //   showError('message', language === 'en'
    //     ? 'Please enter at least 8 words'
    //     : 'कृपया कम से कम 8 शब्द दर्ज करें')
    //   isValid = false
    // }

    return isValid
  }

  const showError = (field: string, message: string): void => {
    const existingError = document.querySelector(`#${field}-error`)
    if (existingError) existingError.remove()

    const input = document.querySelector(`[name="${field}"]`) as HTMLElement
    if (input) {
      input.classList.add('input-error')
      input.style.borderColor = '#ef4444'
      input.style.boxShadow = '0 0 0 1px #ef4444'

      const focusHandler = function (this: HTMLElement) {
        this.style.outline = 'none'
        this.style.boxShadow = '0 0 0 2px #ef4444'
      }

      const inputHandler = function (this: HTMLElement) {
        this.style.borderColor = ''
        this.style.boxShadow = ''
        this.classList.remove('input-error')
        const errorMsg = document.querySelector(`#${field}-error`)
        if (errorMsg) errorMsg.remove()
      }

      input.addEventListener('focus', focusHandler)
      input.addEventListener('input', inputHandler, { once: true })
    }

    const errorElement = document.createElement('div')
    errorElement.id = `${field}-error`
    errorElement.className = 'error-message text-red-500 text-xs mt-1'
    errorElement.textContent = message

    if (input) {
      input.parentNode?.insertBefore(errorElement, input.nextSibling)
    }
  }

  const handleCloseAndReset = (): void => {
    document.querySelectorAll('.error-message').forEach(el => el.remove())
    document.querySelectorAll('.input-error').forEach(el => {
      el.classList.remove('input-error')
      const element = el as HTMLElement
      element.style.borderColor = ''
      element.style.boxShadow = ''
    })

    setErrors({})
    setPhoneError("")
    setIsSubmitted(false)
    setServiceInput("")
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      mailType: "Service",
      selectedServices: [],
    })

    closeModal()
  }

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/service-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mailType: formData.mailType,
          data: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subject: formData.subject,
            message: formData.message,
            services: formData.selectedServices.map(serviceId => ({
              id: serviceId,
              name: services.find(s => s.id === serviceId)?.name || serviceId,
              type: 'service'
            }))
          }
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Failed to send message')
      }

      setIsSubmitted(true)
      toast.success(language === 'en'
        ? 'Message sent successfully!'
        : 'संदेश सफलतापूर्वक भेजा गया!')

      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          mailType: "Service",
          selectedServices: []
        })
        setServiceInput("")
        closeModal()
      }, 3000)
    } catch (error) {
      console.error("Error submitting form:", error)
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
      toast.error(language === 'en'
        ? `Failed to send message: ${errorMessage}`
        : `संदेश भेजने में त्रुटि: ${errorMessage}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={closeModal}>
      <DialogContent
        className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto bg-[#f2f6e8] "
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl md:text-2xl font-semibold mt-12 mb-6 text-primary">
              {language === 'en' ? 'Looking for Details? Ask Away!' : 'कुछ पूछना है? बेझिझक पूछिए!'}
            </DialogTitle>

            <div className="flex items-center gap-2">
                         <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className="text-foreground bg-violet-400 hover:bg-accent hover:text-accent-foreground"
            >
              {language === "en" ? "हिं" : "EN"}
            </Button>

                   {/* WhatsApp Button */}
        <a
          href="https://wa.me/8299824396"
          target="_blank"
          rel="noopener noreferrer"
          className="w-7 h-7 sm:w-9 sm:h-9 
    bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg 
    transition-all duration-300 hover:scale-110 active:scale-90 hover:shadow-xl z-[100]"
          aria-label="Chat on WhatsApp"
        >
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.231 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.964-.941 1.162-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </a>
            </div>
 
          </div>
          <p className="text-sm text-muted-foreground">
            {language === 'en'
              ? "We'll get back to you as soon as possible"
              : 'हम जल्द से जल्द आपसे संपर्क करेंगे'}
          </p>
        </DialogHeader>

<div className=" mt-6">
          <form onSubmit={handleSubmit} className="space-y-4" id="contact-form">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={language === 'en' ? 'Your Name' : 'आपका नाम'}
                disabled={isSubmitting || isSubmitted}
                className="bg-white border-[#cbd5e1] focus-visible:ring-[#0ea5a5]"
                list="name-suggestions"
              />
              <datalist id="name-suggestions">
                <option value="Aarav Sharma" />
                <option value="Priya Patel" />
                <option value="Rahul Kumar" />
                <option value="Anjali Singh" />
                <option value="Vikram Mehta" />
              </datalist>
            </div>

            <div className="space-y-2 relative">
              <div className="flex justify-between">
                <Label>{language === 'en' ? 'Services / Products' : 'सेवाएं / उत्पाद'} ({language === 'en' ? 'Select one or more' : 'एक या अधिक चुनें'})</Label>
              </div>

              <div className="relative">
                <Input
                  value={serviceInput}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setServiceInput(e.target.value)
                    setShowSuggestions(true)
                  }}
                  onFocus={() => {
                    if (serviceInput.trim()) {
                      setShowSuggestions(true)
                    }
                  }}
                  placeholder={language === 'en' ? 'Type to search services...' : 'सेवाएं खोजने के लिए टाइप करें...'}
                  disabled={isSubmitting || isSubmitted}
                  className="bg-white border-[#cbd5e1] focus-visible:ring-[#0ea5a5] pr-10"
                  list="services-list"
                />
                <datalist id="services-list">
                  {services.map((service) => (
                    <option key={service.id} value={service.name} />
                  ))}
                </datalist>

                {serviceInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setServiceInput("")
                      setShowSuggestions(false)
                    }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && filteredServices.length > 0 && (
                <div className="absolute z-10 mt-1 w-full rounded-md border bg-white shadow-lg max-h-60 overflow-auto">
                  <div className="p-1">
                    {filteredServices.map((service) => (
                      <div
                        key={service.id}
                        onClick={() => handleServiceSelect(service)}
                        className="flex items-center justify-between px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer rounded-md"
                      >
                        <span className="flex items-center gap-2">
                          <span className="inline-block text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 border border-blue-200">
                            Service
                          </span>
                          <span>{service.name}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Service Option */}
              {showSuggestions && serviceInput.trim() && !filteredServices.some(s => s.name.toLowerCase() === serviceInput.toLowerCase()) && (
                <div className="absolute z-10 mt-1 w-full rounded-md border bg-white shadow-lg">
                  <div className="p-1">
                    <div
                      onClick={handleCustomService}
                      className="flex items-center justify-between px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer rounded-md"
                    >
                      <span className="flex items-center gap-2">
                        <span className="inline-block text-[10px] px-1.5 py-0.5 rounded bg-green-100 text-green-700 border border-green-200">
                          Custom
                        </span>
                        <span>Use "{serviceInput}"</span>
                      </span>
                      <span className="text-xs text-muted-foreground">Add custom service</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Selected Services Display */}
              {formData.selectedServices.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {formData.selectedServices.map(serviceId => {
                    const service = services.find(s => s.id === serviceId)
                    return (
                      <span
                        key={serviceId}
                        className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                      >
                        {service?.name || serviceId}
                        <span className="ml-2 inline-block text-[9px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 border border-blue-200">
                          Service
                        </span>
                        <button
                          type="button"
                          onClick={() => removeSelectedService(serviceId)}
                          className="ml-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary/20 text-red-500 hover:bg-primary/30 transition"
                        >
                          <svg
                            className="h-2.5 w-2.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            viewBox="0 0 10 10"
                          >
                            <path d="M1 1l8 8M9 1L1 9" strokeLinecap="round" />
                          </svg>
                        </button>
                      </span>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <Label htmlFor="email">Email</Label>
                {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
              </div>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={(e) => { handleChange(e); ensureBottomVisible(); }}
                onFocus={ensureBottomVisible}
                onInput={ensureBottomVisible}
                placeholder="your.email@example.com"
                disabled={isSubmitting || isSubmitted}
                className="bg-white border-[#cbd5e1] focus-visible:ring-[#0ea5a5]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>{language === 'en' ? 'Phone Number' : 'फ़ोन नंबर'}</Label>
                {phoneError && <span className="text-xs text-red-500">{phoneError}</span>}
              </div>
              <PhoneInput
                international
                defaultCountry="IN"
                value={formData.phone}
                onChange={(value: string | undefined) => {
                  setFormData(prev => ({
                    ...prev,
                    phone: value || ""
                  }));
                  if (phoneError) setPhoneError("")
                  ensureBottomVisible()
                }}
                onFocus={ensureBottomVisible}
                placeholder={language === 'en' ? 'Enter phone number' : 'फ़ोन नंबर दर्ज करें'}
                disabled={isSubmitting || isSubmitted}
                className={
                  "[&>input]:h-10 [&>input]:w-full [&>input]:rounded-md [&>input]:border [&>input]:bg-white [&>input]:px-3 [&>input]:py-2 [&>input]:text-sm [&>input]:ring-offset-background [&>input]:file:border-0 [&>input]:file:bg-transparent [&>input]:file:text-sm [&>input]:file:font-medium [&>input]:placeholder:text-muted-foreground [&>input]:focus-visible:outline-none [&>input]:focus-visible:ring-2 [&>input]:focus-visible:ring-[#0ea5a5] [&>input]:focus-visible:ring-offset-2 [&>input]:disabled:cursor-not-allowed [&>input]:disabled:opacity-50 "
                  + (phoneError ? "[&>input]:border-red-500 [&>input]:ring-red-500" : "[&>input]:border-[#cbd5e1]")
                }
              />
            </div>

          </form>

          {/* <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Contact Information</h3>
           
            </div>
          </div> */}
        </div>

        <div className="mt-6">
          
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={(e) => { handleChange(e); ensureBottomVisible(); }}
              onFocus={ensureBottomVisible}
              onInput={ensureBottomVisible}
              placeholder={language === 'en'
                ? 'Tell us about your project or inquiry...'
                : 'हमें अपनी परियोजना या जानकारी के बारे में बताएं... (कम से कम 8 शब्द)'}
              rows={5}
              disabled={isSubmitting || isSubmitted}
              className="min-h-[120px] w-full bg-white border-[#cbd5e1] focus-visible:ring-[#0ea5a5]"
            />
          </div>

          <div className="mt-4 flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseAndReset}
              disabled={isSubmitting}
            >
              {language === 'en' ? 'Close' : 'बंद करें'}
            </Button>
            <Button
              type="submit"
              form="contact-form"
              disabled={isSubmitting || isSubmitted}
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938ल3-2.647z"></path>
                  </svg>
                  {language === 'en' ? 'Sending...' : 'भेजा जा रहा है...'}
                </span>
              ) : isSubmitted ? (
                <span className="flex items-center">
                  <Check className="w-4 h-4 mr-2" />
                  {language === 'en' ? 'Message Sent!' : 'संदेश भेज दिया गया!'}
                </span>
              ) : (
                <span className="flex items-center">
                  <Send className="w-4 h-4 mr-2" />
                  {language === 'en' ? 'Send Message' : 'संदेश भेजें'}
                </span>
              )}
            </Button>
          </div>

             {/* <div className="mt-6 bg-white/60 rounded-md p-3 divide-y divide-gray-200">
               
                <div className="flex items-start space-x-3 py-2">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">Email Us</h4>
                    <a href="mailto:connect@blackpapers.in" className="text-sm text-muted-foreground hover:underline">
                      connect@blackpapers.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3 py-2">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">Call Us</h4>
                    <a href="tel:+918299824396" className="text-sm text-muted-foreground hover:underline">
                      +91 8299824396
                    </a>
                  </div>
                </div>
              </div> */}
        </div>
      </DialogContent>
    </Dialog>
  )
}