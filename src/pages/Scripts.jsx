import React, { useState } from 'react'
import { ArrowLeft, FileText, Volume2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'
import Button from '../components/Button'

const Scripts = () => {
  const [selectedScript, setSelectedScript] = useState(null)
  const [language, setLanguage] = useState('en')

  const scriptCategories = [
    {
      id: 'traffic-stop',
      title: 'Traffic Stop',
      description: 'When pulled over by police',
      scripts: {
        en: [
          {
            situation: 'Officer approaches',
            text: 'Good [morning/afternoon], officer. I understand you pulled me over. How can I help you?'
          },
          {
            situation: 'Asked for documents',
            text: 'I will get my license and registration for you. I am reaching into my [glove compartment/wallet] now.'
          },
          {
            situation: 'Asked about speed',
            text: 'I was being careful to follow the speed limit. May I ask what speed you recorded?'
          },
          {
            situation: 'Request to search',
            text: 'I do not consent to any searches. Am I free to go?'
          }
        ],
        es: [
          {
            situation: 'El oficial se acerca',
            text: 'Buenos [días/tardes], oficial. Entiendo que me detuvo. ¿Cómo puedo ayudarle?'
          },
          {
            situation: 'Pide documentos',
            text: 'Le daré mi licencia y registro. Voy a buscar en mi [guantera/cartera] ahora.'
          },
          {
            situation: 'Pregunta sobre velocidad',
            text: 'Tenía cuidado de seguir el límite de velocidad. ¿Puedo preguntar qué velocidad registró?'
          },
          {
            situation: 'Solicita registrar',
            text: 'No consiento a ningún registro. ¿Soy libre de irme?'
          }
        ]
      }
    },
    {
      id: 'street-encounter',
      title: 'Street Encounter',
      description: 'When approached by police on foot',
      scripts: {
        en: [
          {
            situation: 'Initial contact',
            text: 'Hello, officer. How can I help you today?'
          },
          {
            situation: 'Asked what you\'re doing',
            text: 'I am [walking home/going to work/running errands]. Am I free to go?'
          },
          {
            situation: 'Asked for ID',
            text: 'May I ask if I am required to show ID? I would like to know if I am being detained.'
          },
          {
            situation: 'Feel threatened',
            text: 'I do not want any trouble. I am going to remain silent and would like to speak to a lawyer.'
          }
        ],
        es: [
          {
            situation: 'Contacto inicial',
            text: 'Hola, oficial. ¿Cómo puedo ayudarle hoy?'
          },
          {
            situation: 'Pregunta qué está haciendo',
            text: 'Estoy [caminando a casa/yendo al trabajo/haciendo mandados]. ¿Soy libre de irme?'
          },
          {
            situation: 'Pide identificación',
            text: '¿Puedo preguntar si necesito mostrar identificación? Me gustaría saber si estoy detenido.'
          },
          {
            situation: 'Se siente amenazado',
            text: 'No quiero problemas. Voy a permanecer en silencio y me gustaría hablar con un abogado.'
          }
        ]
      }
    },
    {
      id: 'home-visit',
      title: 'Home Visit',
      description: 'When police come to your home',
      scripts: {
        en: [
          {
            situation: 'Police at door',
            text: 'Hello, officers. I prefer to speak with you through the door. Do you have a warrant?'
          },
          {
            situation: 'No warrant',
            text: 'I do not consent to you entering my home. Please slide any documents under the door.'
          },
          {
            situation: 'Questions about others',
            text: 'I am exercising my right to remain silent. I would like to speak to a lawyer.'
          },
          {
            situation: 'Persistent requests',
            text: 'I have clearly stated I do not consent to entry. Please leave my property unless you have a warrant.'
          }
        ],
        es: [
          {
            situation: 'Policía en la puerta',
            text: 'Hola, oficiales. Prefiero hablar con ustedes a través de la puerta. ¿Tienen una orden judicial?'
          },
          {
            situation: 'Sin orden judicial',
            text: 'No consiento a que entren en mi casa. Por favor deslicen cualquier documento bajo la puerta.'
          },
          {
            situation: 'Preguntas sobre otros',
            text: 'Estoy ejerciendo mi derecho a permanecer en silencio. Me gustaría hablar con un abogado.'
          },
          {
            situation: 'Solicitudes persistentes',
            text: 'He declarado claramente que no consiento la entrada. Por favor salgan de mi propiedad a menos que tengan una orden judicial.'
          }
        ]
      }
    }
  ]

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language === 'es' ? 'es-ES' : 'en-US'
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    }
  }

  if (selectedScript) {
    const category = scriptCategories.find(c => c.id === selectedScript)
    const scripts = category.scripts[language]

    return (
      <div className="space-y-6 pt-6">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Button 
            variant="ghost" 
            size="icon" 
            className="mr-3 text-white"
            onClick={() => setSelectedScript(null)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-white">{category.title} Scripts</h1>
            <p className="text-blue-100">{category.description}</p>
          </div>
        </div>

        {/* Language Toggle */}
        <div className="flex justify-center space-x-2 mb-6">
          <Button
            variant={language === 'en' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setLanguage('en')}
            className={language === 'en' ? '' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}
          >
            English
          </Button>
          <Button
            variant={language === 'es' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setLanguage('es')}
            className={language === 'es' ? '' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}
          >
            Español
          </Button>
        </div>

        {/* Scripts */}
        <div className="space-y-4">
          {scripts.map((script, index) => (
            <Card key={index} className="p-6">
              <div className="mb-3">
                <h3 className="font-semibold text-gray-900 mb-2">
                  {script.situation}
                </h3>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-gray-800 text-lg leading-relaxed">
                  "{script.text}"
                </p>
              </div>
              <div className="flex space-x-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => speakText(script.text)}
                  className="flex-1"
                >
                  <Volume2 className="w-4 h-4 mr-2" />
                  Listen
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigator.clipboard.writeText(script.text)}
                  className="flex-1"
                >
                  Copy Text
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Link to="/record">
            <Button variant="destructive" className="w-full">
              Start Recording
            </Button>
          </Link>
          <Button variant="outline" className="w-full border-white/20 text-white bg-white/10 hover:bg-white/20">
            Send Alert
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 pt-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <Link to="/">
          <Button variant="ghost" size="icon" className="mr-3 text-white">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white">De-escalation Scripts</h1>
          <p className="text-blue-100">Choose your situation for guided responses</p>
        </div>
      </div>

      {/* Script Categories */}
      <div className="space-y-4">
        {scriptCategories.map((category) => (
          <Card 
            key={category.id} 
            className="p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer"
            onClick={() => setSelectedScript(category.id)}
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {category.description}
                </p>
              </div>
              <div className="text-gray-400">
                <ArrowLeft className="w-5 h-5 rotate-180" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Emergency Note */}
      <Card className="p-6 bg-yellow-50 border-yellow-200">
        <div className="text-center">
          <h3 className="font-semibold text-yellow-900 mb-2">
            Remember: Stay Calm
          </h3>
          <p className="text-yellow-800 text-sm">
            These scripts are designed to help you communicate clearly while protecting your rights. 
            Speak slowly, remain calm, and avoid sudden movements.
          </p>
        </div>
      </Card>
    </div>
  )
}

export default Scripts