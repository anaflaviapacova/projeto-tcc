```javascript
        </div>
      </section>

      <section className="bg-black text-white py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-sm uppercase tracking-[0.3em] text-gray-400">
              Profissionais
            </span>

            <h2 className="text-4xl font-bold mt-3">
              Recursos para médicos formados
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {professionalFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white/10 border border-white/10 rounded-3xl p-7"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {feature.title}
                </h3>

                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t bg-white py-10 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-xl">MedConnect</h3>
            <p className="text-gray-500 text-sm mt-1">
              Educação médica e oportunidades profissionais.
            </p>
          </div>

          <div className="flex gap-6 text-gray-500 text-sm">
            <button className="hover:text-black transition">Sobre</button>
            <button className="hover:text-black transition">Contato</button>
            <button className="hover:text-black transition">Suporte</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
```
