import React, { useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import "./VirtualKeyboard.css" // Стили клавиатуры

interface VirtualKeyboardProps {
  value: string
  onInput: (newValue: string) => void
  onEnter?: (event?: Event) => void
}

const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ value, onInput, onEnter }) => {
  const { i18n } = useTranslation()
  const initialLanguage = i18n.language || "en"
  const [currentLanguage, setCurrentLanguage] = useState<string>(initialLanguage)
  const [isShiftActive, setShiftActive] = useState<boolean>(false)
  const [isCapsLockActive, setCapsLockActive] = useState<boolean>(false)
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(window.innerWidth <= 500)

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 500)
    }
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const layouts: Record<string, string[][]> = {
    en: [
      isShiftActive || isCapsLockActive
        ? ["Q","W","E","R","T","Y","U","I","O","P","-","⌫"]
        : ["q","w","e","r","t","y","u","i","o","p","-","⌫"],
      isShiftActive || isCapsLockActive
        ? ["⇪","A","S","D","F","G","H","J","K","L","↵"]
        : ["⇪","a","s","d","f","g","h","j","k","l","↵"],
      isShiftActive || isCapsLockActive
        ? ["⇧","Lang","Z","X","C","V","B","N","M","⇧"]
        : ["⇧","Lang","z","x","c","v","b","n","m","⇧"],
      ["space"]
    ],
    ru: [
      isShiftActive || isCapsLockActive
        ? ["Й","Ц","У","К","Е","Н","Г","Ш","Щ","З","Х","Ъ","-","⌫"]
        : ["й","ц","у","к","е","н","г","ш","щ","з","х","ъ","-","⌫"],
      isShiftActive || isCapsLockActive
        ? ["⇪","Ф","Ы","В","А","П","Р","О","Л","Д","Ж","Э","↵"]
        : ["⇪","ф","ы","в","а","п","р","о","л","д","ж","э","↵"],
      isShiftActive || isCapsLockActive
        ? ["⇧","Lang","Я","Ч","С","М","И","Т","Ь","Б","Ю","⇧"]
        : ["⇧","Lang","я","ч","с","м","и","т","ь","б","ю","⇧"],
      ["space"]
    ],
    de: [
      isShiftActive || isCapsLockActive
        ? ["Q","W","E","R","T","Z","U","I","O","P","Ü","-","⌫"]
        : ["q","w","e","r","t","z","u","i","o","p","ü","-","⌫"],
      isShiftActive || isCapsLockActive
        ? ["⇪","A","S","D","F","G","H","J","K","L","Ö","Ä","↵"]
        : ["⇪","a","s","d","f","g","h","j","k","l","ö","ä","↵"],
      isShiftActive || isCapsLockActive
        ? ["⇧","Lang","Y","X","C","V","B","N","M","ß","⇧"]
        : ["⇧","Lang","y","x","c","v","b","n","m","ß","⇧"],
      ["space"]
    ],
  }

  const languageNames: Record<string, { full: string; short: string }> = {
    en: { full: "English", short: "Eng" },
    ru: { full: "Русский", short: "Рус" },
    de: { full: "Deutsch", short: "Deu" }
  }

  const handleKeyPress = (key: string) => {
    if (key === "⇧") {
      setShiftActive(prev => !prev)
    } else if (key === "⇪") {
      setCapsLockActive(prev => !prev)
    } else if (key === "⌫") {
      onInput(value.slice(0, -1))
    } else if (key === "space") {
      onInput(value + " ")
    } else if (key === "Lang") {
      switchLanguage()
    } else if (key === "↵") {
      if (onEnter) {
        const event = new Event("submit", { bubbles: true, cancelable: true })
        onEnter(event)
      }
    } else {
      const character = isShiftActive || isCapsLockActive ? key.toUpperCase() : key.toLowerCase()
      setShiftActive(false)
      onInput(value + character)
    }
  }

  const switchLanguage = () => {
    const languages = Object.keys(layouts)
    const nextIndex = (languages.indexOf(currentLanguage) + 1) % languages.length
    setCurrentLanguage(languages[nextIndex])
  }

  return (
    <div className="virtual-keyboard">
      {layouts[currentLanguage]?.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((key, keyIndex) => (
            <button
              key={`${key}-${rowIndex}-${keyIndex}`}
              className={`keyboard-key 
                ${key === "Lang" ? "lang-key" : ""} 
                ${key === "⇪" ? `caps-key ${isCapsLockActive ? "active" : ""}` : ""}
                ${key === "⇧" ? `shift-key ${isShiftActive ? "active" : ""}` : ""}
                ${key === "↵" ? "enter-key" : ""}`}
              onClick={() => handleKeyPress(key)}
              type={key === "↵" ? "submit" : "button"}
            >
              {key === "space"
                ? " "
                : key === "Lang"
                ? isSmallScreen
                  ? languageNames[currentLanguage].short
                  : languageNames[currentLanguage].full
                : key}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

export default VirtualKeyboard