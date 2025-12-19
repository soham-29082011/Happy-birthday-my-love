"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import GradientButton from "../GradientButton"
import { ArrowRight } from "lucide-react";

export default function MessageScreen({ onNext }) {
    const [flipped, setFlipped] = useState(false);

    return (
        <div className="px-4 md:px-6 py-10 text-center">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-3xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 drop-shadow mb-6 leading-tight"
            >
                A Special Message
            </motion.h2>

            <div className="mx-auto relative w-full max-w-3xl flex justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className=" h-auto max-w-xl bg-gradient-to-br from-pink-200 via-pink-100 to-pink-50 rounded-2xl shadow-lg p-4 md:p-6 text-center"
                >
                    <p className="text-[#301733] text-base md:text-lg leading-relaxed overflow-y-auto max-h-[400px] pr-2">
                        Happy Birthday, sweet heart💝 You’re not just someone I love. You’re the place my mind goes when it needs peace. In a world that changes too fast, you feel steady, familiar in the best way.😌🤌 
                        Being with you makes things feel clearer, lighter, more real.💖😍🤩 There are moments when nothing makes sense until I think of you, and somehow that’s enough.🥰 
                        You’ve changed the way I see comfort and closeness without even trying. You don’t need to do anything extra to matter. You already do, completely.😁😊😚 
                        I don’t wish you a "perfect" life. I wish you a real one, full of growth, small wins, quiet happiness, and moments that feel truly yours. And I hope you always know this, that to someone out here, you are not replaceable, not optional, not temporary.🥺❣️💓 Today is about you. About the fact that the world is better simply because you exist.💓🥰😍💖🤌❣️💘💕💝😘 go. Wishing you endless happiness,
                    </p>
                </motion.div>
            </div>
        </div>
    )
}