import { motion, AnimatePresence } from 'framer-motion';
import './App.css';
import { useState } from 'react';


const variants={
  hidden:{opacity:0},
   visible:{opacity:1, 
    transition:{staggerChildren:0.6}
 }
}
 const listVariants={
  hidden:{opacity:0, y:20},
  visible:{opacity:1, y:0, transition:{duration:0.8},
  exit:{opacity:0, y:-20, transition:{duration:0.4}}
 }

 }
const toastVariants={
  hidden:{x:200, opacity:0},
  visible:{x:0, opacity:1, transition:{duration:0.5}},
  exit:{x:200, opacity:0, transition:{duration:0.5}}
}


function App(){
  const [showToast, setShowToast] = useState(false);

  return(
    <div style={{padding:40}}>
      <motion.div
      initial={{ x:200, backgroundColor:'#ffffff8c' }}
      animate={{ x:500, backgroundColor:'#674391' }}
      transition={{duration: 1.2 }}
      style={{
        width:290,
        height:50,
        borderRadius:12,
        marginBottom:20
      }}
      > 
      <h1>Card de Boas Vindas</h1>
      </motion.div>

      <motion.button
      whileHover={{ scale:1.5}}
      whileTap={{scale:0.95}}
      onClick={()=> setShowToast(true)}
      style={{
        margin: 20,
        padding: 8,
        fontSize: 16,
        border: 'none',
        borderRadius: 8,
        cursor: 'pointer',
        backgroundColor: '#b188c9',
        color: '#0e0d0d',
        
      }}
      >
        Enviar
      </motion.button>

      <motion.ul
      variants={variants}
      initial="hidden"
      animate="visible"
      style={{marginTop: 30}}
      > {[1,2,3,4,5].map((item)=>(
        <motion.li 
        key={item} 
        variants={listVariants} 
        style={{marginBottom: 10}}
        > 
          Nome {item}
        </motion.li>
      ))}
      </motion.ul>

      <AnimatePresence>
        {showToast && (
          <motion.div
            variants={toastVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            style={{
              position: 'fixed',
              bottom: 20,
              right: 20,
              padding: 12,
              backgroundColor: '#674391',
              color: '#ffffff',
              borderRadius: 8,
            }}>
            <p>Mensagem enviada!</p>
          
          <button 
               onClick={() => setShowToast(false)}
               style={{margin: 8}}
               >
                Fechar
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default App;

