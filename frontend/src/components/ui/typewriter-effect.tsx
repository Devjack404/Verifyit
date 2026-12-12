// Diadaptasi dari Aceternity UI "typewriter-effect".
// Perbedaan dari sumber (lihat juga laporan di log):
// - import cn memakai path relatif (proyek ini tidak punya alias "@/").
// - TypewriterEffect: menghormati "kurangi animasi" (teks langsung tampil penuh, kursor diam),
//   sumber aslinya tidak punya penanganan ini.
// - TypewriterEffect: ada salinan teks tak terlihat untuk mencadangkan tinggi judul, supaya
//   isi di bawahnya tidak bergeser saat huruf muncul satu per satu.
// - TypewriterEffect: animasi hanya berjalan sekali (useInView once).
// - Lapisan animasi diberi aria-hidden; pemanggil menyediakan teks lengkap untuk pembaca layar.
import { cn } from "../../lib/utils";
import { motion, stagger, useAnimate, useInView, useReducedMotion } from "motion/react";
import { useEffect } from "react";

type Word = { text: string; className?: string };

export const TypewriterEffect = ({
  words,
  className,
  cursorClassName,
}: {
  words: Word[];
  className?: string;
  cursorClassName?: string;
}) => {
  // split text inside of words into array of characters
  const wordsArray = words.map((word) => {
    return {
      ...word,
      text: word.text.split(""),
    };
  });

  const [scope, animate] = useAnimate();
  const isInView = useInView(scope, { once: true });
  const kurangiGerak = useReducedMotion();
  useEffect(() => {
    if (isInView) {
      animate(
        "span",
        {
          display: "inline-block",
          opacity: 1,
          width: "fit-content",
        },
        kurangiGerak
          ? { duration: 0 }
          : {
              duration: 0.3,
              delay: stagger(0.1),
              ease: "easeInOut",
            }
      );
    }
  }, [isInView, kurangiGerak, animate]);

  // tampil = false: huruf disembunyikan dulu lalu dianimasikan (sumber asli).
  // tampil = true : semua huruf terlihat, dipakai untuk salinan pencadang tinggi.
  const renderWords = (tampil: boolean) => {
    return wordsArray.map((word, idx) => {
      return (
        <div key={`word-${idx}`} className="inline-block">
          {word.text.map((char, index) =>
            tampil ? (
              <span key={`char-${index}`} className={cn(`dark:text-white text-black`, word.className)}>
                {char}
              </span>
            ) : (
              <motion.span
                initial={{}}
                key={`char-${index}`}
                className={cn(`dark:text-white text-black opacity-0 hidden`, word.className)}
              >
                {char}
              </motion.span>
            )
          )}
          &nbsp;
        </div>
      );
    });
  };

  const kursor = (
    <motion.span
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={
        kurangiGerak
          ? { duration: 0 }
          : {
              duration: 0.8,
              repeat: Infinity,
              repeatType: "reverse",
            }
      }
      className={cn("inline-block rounded-sm w-[4px] h-4 md:h-6 lg:h-10 bg-blue-500", cursorClassName)}
    ></motion.span>
  );

  return (
    <div
      aria-hidden="true"
      className={cn("relative text-base sm:text-xl md:text-3xl lg:text-5xl font-bold text-center", className)}
    >
      {/* Salinan tak terlihat: mencadangkan tinggi akhir judul (tidak ada pergeseran tata letak) */}
      <div className="invisible">
        {renderWords(true)}
        <span className="inline-block w-[4px]" />
      </div>
      <div className="absolute inset-0">
        <motion.div ref={scope} className="inline">
          {renderWords(false)}
        </motion.div>
        {kursor}
      </div>
    </div>
  );
};

export const TypewriterEffectSmooth = ({
  words,
  className,
  cursorClassName,
}: {
  words: Word[];
  className?: string;
  cursorClassName?: string;
}) => {
  // split text inside of words into array of characters
  const wordsArray = words.map((word) => {
    return {
      ...word,
      text: word.text.split(""),
    };
  });
  const renderWords = () => {
    return (
      <div>
        {wordsArray.map((word, idx) => {
          return (
            <div key={`word-${idx}`} className="inline-block">
              {word.text.map((char, index) => (
                <span key={`char-${index}`} className={cn(`dark:text-white text-black `, word.className)}>
                  {char}
                </span>
              ))}
              &nbsp;
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={cn("flex space-x-1 my-6", className)}>
      <motion.div
        className="overflow-hidden pb-2"
        initial={{
          width: "0%",
        }}
        whileInView={{
          width: "fit-content",
        }}
        transition={{
          duration: 2,
          ease: "linear",
          delay: 1,
        }}
      >
        <div
          className="text-xs sm:text-base md:text-xl lg:text:3xl xl:text-5xl font-bold"
          style={{
            whiteSpace: "nowrap",
          }}
        >
          {renderWords()}{" "}
        </div>{" "}
      </motion.div>
      <motion.span
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,

          repeat: Infinity,
          repeatType: "reverse",
        }}
        className={cn("block rounded-sm w-[4px]  h-4 sm:h-6 xl:h-12 bg-blue-500", cursorClassName)}
      ></motion.span>
    </div>
  );
};
