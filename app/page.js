'use client';

import InteractiveCodeEditor from './component/InteractiveCodeEditor';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-blush via-white to-sky text-pink-900 font-sans leading-relaxed">
      {/* Header */}
      <header className="bg-barbie text-white sticky top-0 z-50 shadow-[0_0_20px_rgba(255,105,180,0.6)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-5 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 md:w-16 md:h-16 flex-shrink-0">
              <Image
                src="/Pretty in Pink Logo.png"
                alt="Pretty in Pink Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold">Pretty in Pink!</h1>
          </div>
          <nav className="space-x-4 text-sm font-semibold flex flex-wrap">
            <a href="#intro" className="hover:underline">Intro</a>
            <a href="#colors" className="hover:underline">Colors</a>
            <a href="#buttons" className="hover:underline">Buttons</a>
            <a href="#images" className="hover:underline">Images</a>
            <a href="#typography" className="hover:underline">Typography</a>
            <a href="#flexbox" className="hover:underline">Flexbox</a>
            <a href="#grid" className="hover:underline">Grid</a>
            <a href="#spacing" className="hover:underline">Spacing</a>
            <a href="#tips" className="hover:underline">Tips</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="intro" className="max-w-4xl mx-auto text-center py-20 px-6">
        <h2 className="text-5xl font-extrabold mb-6">Learn Tailwind CSS ✨</h2>
        <p className="text-lg mb-8">A friendly, beginner-first tutorial blog designed to help you feel confident, creative, and powerful while learning CSS — no intimidation, no gatekeeping.</p>
        <p className="bg-pink-50 border-l-4 border-barbie p-4 rounded-xl text-left">💡 <strong>Think of Tailwind like fashion:</strong> instead of writing long CSS files, you pick ready-made styles (classes) and layer them like outfits.</p>
      </section>

      {/* Colors Section */}
      <section id="colors" className="max-w-6xl mx-auto px-6 py-16 bg-white/50">
        <h3 className="text-3xl font-bold mb-6">🎨 Colors - Your Design Palette</h3>
        <p className="mb-8 text-lg">Colors in Tailwind are like choosing paint for your room. You can use them for backgrounds, text, borders, and more!</p>

        <div className="space-y-8">
          {/* Color Palette Reference - First */}
          <div className="bg-white p-6 rounded-xl shadow border-2 border-barbie">
            <h4 className="text-xl font-bold mb-4">🎨 Color Palette Reference</h4>
            <p className="mb-4 text-pink-800 font-semibold">📌 <strong>Important:</strong> Use only the colors shown below in the examples!</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div className="bg-barbie p-4 rounded text-white text-center text-sm font-semibold">Barbie<br/>#FF69B4</div>
              <div className="bg-blush p-4 rounded text-pink-900 text-center text-sm font-semibold">Blush<br/>#FFB6C1</div>
              <div className="bg-sky p-4 rounded text-white text-center text-sm font-semibold">Sky<br/>#00BFFF</div>
              <div className="bg-pink-500 p-4 rounded text-white text-center text-sm font-semibold">Pink-500</div>
              <div className="bg-purple-400 p-4 rounded text-white text-center text-sm font-semibold">Purple-400</div>
              <div className="bg-blue-400 p-4 rounded text-white text-center text-sm font-semibold">Blue-400</div>
              <div className="bg-green-400 p-4 rounded text-white text-center text-sm font-semibold">Green-400</div>
              <div className="bg-yellow-300 p-4 rounded text-gray-800 text-center text-sm font-semibold">Yellow-300</div>
            </div>
            <p className="mt-4 text-sm text-pink-700">💡 Tailwind has colors from 50 (lightest) to 950 (darkest). Try pink-100, pink-300, pink-700!</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Background Colors</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">bg-</code> prefix for backgrounds. Try changing the color below using colors from the palette above!</p>
            <InteractiveCodeEditor
              defaultCode={`<div class="bg-barbie text-white p-6 rounded-xl text-center">
  Pretty Pink Box 💖
</div>`}
              description="Change bg-barbie to bg-sky, bg-blush, bg-pink-500, bg-purple-400, bg-blue-400, bg-green-400, or bg-yellow-300"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Text Colors</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">text-</code> prefix for text colors. Use colors from the palette above!</p>
            <InteractiveCodeEditor
              defaultCode={`<p class="text-barbie text-2xl font-bold">
  Hello Beautiful!
</p>`}
              exampleType="text"
              description="Try text-sky, text-purple-400, text-blue-400, text-green-400, or text-yellow-300"
            />
          </div>
        </div>
      </section>

      {/* Buttons Section */}
      <section id="buttons" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-6">🔘 Buttons - Make Things Clickable</h3>
        <p className="mb-8 text-lg">Buttons are everywhere! Learn to style them beautifully with Tailwind.</p>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Basic Button</h4>
            <p className="mb-4 text-pink-800">Start with colors, padding, and rounded corners.</p>
            <InteractiveCodeEditor
              defaultCode={`<button class="bg-barbie text-white px-6 py-3 rounded-lg">
  Click Me
</button>`}
              exampleType="button"
              description="Try changing px-6 (horizontal padding) or py-3 (vertical padding)"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Rounded Buttons</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">rounded-full</code> for pill-shaped buttons!</p>
            <InteractiveCodeEditor
              defaultCode={`<button class="bg-sky text-white px-8 py-4 rounded-full font-bold hover:bg-blue-400 transition">
  Hover Me!
</button>`}
              exampleType="button"
              description="Try rounded-lg, rounded-xl, rounded-2xl, or rounded-full"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Button with Hover Effects</h4>
            <p className="mb-4 text-pink-800">Add <code className="bg-pink-100 px-2 py-1 rounded">hover:</code> for interactive effects!</p>
            <InteractiveCodeEditor
              defaultCode={`<button class="bg-purple-400 text-white px-6 py-3 rounded-lg hover:bg-purple-500 hover:scale-105 transition shadow-lg">
  Hover & Scale
</button>`}
              exampleType="button"
              description="Try hover:scale-110, hover:shadow-xl, or hover:rotate-2"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Button Examples</h4>
            <div className="flex flex-wrap gap-4 mt-4">
              <button className="bg-barbie text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition">Primary</button>
              <button className="bg-sky text-white px-6 py-3 rounded-lg hover:bg-blue-500 transition">Secondary</button>
              <button className="bg-white border-2 border-barbie text-barbie px-6 py-3 rounded-lg hover:bg-barbie hover:text-white transition">Outline</button>
              <button className="bg-blush text-pink-900 px-6 py-3 rounded-full hover:shadow-lg transition">Rounded</button>
            </div>
          </div>
        </div>
      </section>

      {/* Images Section */}
      <section id="images" className="max-w-6xl mx-auto px-6 py-16 bg-white/50">
        <h3 className="text-3xl font-bold mb-6">🖼️ Images - Shape Your Visuals</h3>
        <p className="mb-8 text-lg">Make images look amazing with rounded corners, circles, and perfect sizing!</p>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Rounded Images</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">rounded-</code> for soft corners on your images.</p>
            <div className="bg-pink-50 border-l-4 border-barbie p-4 rounded-xl mb-4">
              <p className="text-sm text-pink-800">📌 <strong>Note:</strong> The images below are examples only and are not editable. They demonstrate how Tailwind classes affect image styling.</p>
            </div>
            <div className="flex items-center justify-center p-6 bg-white rounded-lg border-2 border-dashed border-pink-200">
              <img 
                src="/taffy.jpg" 
                alt="Rounded example" 
                className="w-48 h-48 rounded-lg"
              />
            </div>
            <pre className="bg-white rounded-2xl p-5 shadow text-sm overflow-x-auto mt-4"><code>{`<img src="your-image.png" alt="Description" class="w-48 h-48 rounded-lg">
`}</code></pre>
            <p className="mt-4 text-sm text-pink-700">💡 Try <code className="bg-pink-100 px-1 rounded">rounded-md</code>, <code className="bg-pink-100 px-1 rounded">rounded-lg</code>, <code className="bg-pink-100 px-1 rounded">rounded-xl</code>, <code className="bg-pink-100 px-1 rounded">rounded-2xl</code>, or <code className="bg-pink-100 px-1 rounded">rounded-full</code> for circles!</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Circular Images</h4>
            <p className="mb-4 text-pink-800">Perfect circles with <code className="bg-pink-100 px-2 py-1 rounded">rounded-full</code>! Great for profile pictures.</p>
            <div className="flex items-center justify-center p-6 bg-white rounded-lg border-2 border-dashed border-pink-200">
              <img 
                src="/riff.jpg" 
                alt="Circular example" 
                className="w-32 h-32 rounded-full"
              />
            </div>
            <pre className="bg-white rounded-2xl p-5 shadow text-sm overflow-x-auto mt-4"><code>{`<img src="profile.png" alt="Profile picture" class="w-32 h-32 rounded-full">
`}</code></pre>
            <p className="mt-4 text-sm text-pink-700">💡 Make sure width and height are the same for perfect circles!</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Image Sizes</h4>
            <p className="mb-4 text-pink-800">Control size with <code className="bg-pink-100 px-2 py-1 rounded">w-</code> and <code className="bg-pink-100 px-2 py-1 rounded">h-</code> classes.</p>
            <div className="flex items-center justify-center gap-4 p-6 bg-white rounded-lg border-2 border-dashed border-pink-200">
              <img 
                src="/barbie.jpg" 
                alt="Small" 
                className="w-16 h-16 rounded-xl"
              />
              <img 
                src="/ken.jpg" 
                alt="Medium" 
                className="w-24 h-24 rounded-xl"
              />
              <img 
                src="/raquelle.jpg" 
                alt="Large" 
                className="w-32 h-32 rounded-xl"
              />
            </div>
            <pre className="bg-white rounded-2xl p-5 shadow text-sm overflow-x-auto mt-4"><code>{`<img src="image.png" alt="Description" class="w-24 h-24 rounded-xl">
`}</code></pre>
            <p className="mt-4 text-sm text-pink-700">💡 Try <code className="bg-pink-100 px-1 rounded">w-16 h-16</code> (small), <code className="bg-pink-100 px-1 rounded">w-40 h-40</code> (medium), or <code className="bg-pink-100 px-1 rounded">w-48 h-48</code> (large)</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Image Examples</h4>
            <p className="mb-4 text-pink-800">Here are examples of different image styles you can create with Tailwind:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div className="text-center">
                <img 
                  src="/bts.jpg" 
                  alt="Rounded" 
                  className="w-full h-32 rounded-lg mb-2"
                />
                <p className="text-xs text-pink-700">rounded-lg</p>
              </div>
              <div className="text-center">
                <img 
                  src="/bp.jpg" 
                  alt="Circular" 
                  className="w-full h-32 rounded-full mb-2"
                />
                <p className="text-xs text-pink-700">rounded-full</p>
              </div>
              <div className="text-center">
                <img 
                  src="/ive.jpg" 
                  alt="Square" 
                  className="w-full h-32 rounded-xl mb-2"
                />
                <p className="text-xs text-pink-700">rounded-xl</p>
              </div>
              <div className="text-center">
                <img 
                  src="/dream.jpg" 
                  alt="Box" 
                  className="w-full h-32 mb-2 border-2 border-barbie"
                />
                <p className="text-xs text-pink-700">with border</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-pink-700">💡 These images are examples only. Replace the placeholder URLs with your own PNG images!</p>
          </div>
        </div>
      </section>

      {/* Typography Section */}
      <section id="typography" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-6">✍️ Typography - Beautiful Text</h3>
        <p className="mb-8 text-lg">Make your text stand out with different sizes, weights, and styles!</p>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Text Sizes</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">text-</code> with sizes from xs to 9xl.</p>
            <InteractiveCodeEditor
              defaultCode={`<p class="text-2xl font-bold text-barbie">
  Big Bold Text
</p>`}
              exampleType="text"
              description="Try text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl, text-4xl, or text-5xl"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Font Weights</h4>
            <p className="mb-4 text-pink-800">Control how bold your text is with <code className="bg-pink-100 px-2 py-1 rounded">font-</code> classes.</p>
            <InteractiveCodeEditor
              defaultCode={`<p class="text-xl font-bold text-purple-400">
  Bold Text
</p>`}
              exampleType="text"
              description="Try font-thin, font-light, font-normal, font-medium, font-semibold, font-bold, or font-extrabold"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Text Alignment</h4>
            <p className="mb-4 text-pink-800">Align text left, center, or right!</p>
            <InteractiveCodeEditor
              defaultCode={`<div class="text-center">
  <p class="text-2xl text-sky font-semibold">
    Centered Text
  </p>
</div>`}
              description="Try text-left, text-center, or text-right. Note: text alignment works on block elements!"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Typography Examples</h4>
            <div className="space-y-3 mt-4">
              <h1 className="text-4xl font-extrabold text-barbie">Heading 1 - Extra Bold</h1>
              <h2 className="text-3xl font-bold text-purple-400">Heading 2 - Bold</h2>
              <h3 className="text-2xl font-semibold text-sky">Heading 3 - Semi Bold</h3>
              <p className="text-lg text-pink-800">Regular paragraph text</p>
              <p className="text-sm text-gray-600 italic">Small italic text</p>
            </div>
          </div>
        </div>
      </section>

      {/* Flexbox Section */}
      <section id="flexbox" className="max-w-6xl mx-auto px-6 py-16 bg-white/50">
        <h3 className="text-3xl font-bold mb-6">📦 Flexbox - Arrange Items</h3>
        <p className="mb-8 text-lg">Flexbox is like organizing items in a row or column. Perfect for navigation bars, cards, and layouts!</p>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Horizontal Layout (Row)</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">flex</code> to arrange items side by side.</p>
            <InteractiveCodeEditor
              defaultCode={`<div class="flex gap-4">
  <div class="bg-barbie text-white p-4 rounded">Item 1</div>
  <div class="bg-sky text-white p-4 rounded">Item 2</div>
  <div class="bg-purple-400 text-white p-4 rounded">Item 3</div>
</div>`}
              description="Try adding justify-center, justify-between, or items-center"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Vertical Layout (Column)</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">flex flex-col</code> to stack items vertically.</p>
            <InteractiveCodeEditor
              defaultCode={`<div class="flex flex-col gap-4">
  <div class="bg-barbie text-white p-4 rounded">Top</div>
  <div class="bg-sky text-white p-4 rounded">Middle</div>
  <div class="bg-purple-400 text-white p-4 rounded">Bottom</div>
</div>`}
              description="Try adding items-center or items-end for alignment"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Centering Content</h4>
            <p className="mb-4 text-pink-800">Perfect for centering items both horizontally and vertically!</p>
            <InteractiveCodeEditor
              defaultCode={`<div class="flex items-center justify-center h-32 bg-pink-100 rounded">
  <div class="bg-barbie text-white p-4 rounded">
    Centered!
  </div>
</div>`}
              description="items-center = vertical, justify-center = horizontal"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Flexbox Properties</h4>
            <div className="grid md:grid-cols-2 gap-4 mt-4 text-sm">
              <div className="bg-pink-50 p-4 rounded">
                <strong className="text-barbie">justify-</strong> (horizontal)
                <ul className="mt-2 space-y-1 text-pink-800">
                  <li>• justify-start (left)</li>
                  <li>• justify-center (center)</li>
                  <li>• justify-end (right)</li>
                  <li>• justify-between (space between)</li>
                </ul>
              </div>
              <div className="bg-pink-50 p-4 rounded">
                <strong className="text-barbie">items-</strong> (vertical)
                <ul className="mt-2 space-y-1 text-pink-800">
                  <li>• items-start (top)</li>
                  <li>• items-center (middle)</li>
                  <li>• items-end (bottom)</li>
                  <li>• items-stretch (fill)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section id="grid" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-6">🔲 Grid - Perfect Layouts</h3>
        <p className="mb-8 text-lg">Grid is like a table or spreadsheet - perfect for card layouts, galleries, and organized content!</p>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Basic Grid</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">grid grid-cols-</code> to create columns.</p>
            <InteractiveCodeEditor
              defaultCode={`<div class="grid grid-cols-3 gap-4">
  <div class="bg-barbie text-white p-4 rounded text-center">1</div>
  <div class="bg-sky text-white p-4 rounded text-center">2</div>
  <div class="bg-purple-400 text-white p-4 rounded text-center">3</div>
</div>`}
              description="Try grid-cols-2, grid-cols-4, or grid-cols-5"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Responsive Grid</h4>
            <p className="mb-4 text-pink-800">Make grids that adapt to screen size with <code className="bg-pink-100 px-2 py-1 rounded">md:</code> or <code className="bg-pink-100 px-2 py-1 rounded">lg:</code>!</p>
            <InteractiveCodeEditor
              defaultCode={`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <div class="bg-barbie text-white p-4 rounded">Card 1</div>
  <div class="bg-sky text-white p-4 rounded">Card 2</div>
  <div class="bg-purple-400 text-white p-4 rounded">Card 3</div>
</div>`}
              description="1 column on mobile, 2 on tablet, 3 on desktop!"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Grid Gap</h4>
            <p className="mb-4 text-pink-800">Control spacing between grid items with <code className="bg-pink-100 px-2 py-1 rounded">gap-</code>.</p>
            <InteractiveCodeEditor
              defaultCode={`<div class="grid grid-cols-3 gap-6">
  <div class="bg-barbie text-white p-4 rounded">A</div>
  <div class="bg-sky text-white p-4 rounded">B</div>
  <div class="bg-purple-400 text-white p-4 rounded">C</div>
</div>`}
              description="Try gap-2 (small), gap-4 (medium), gap-8 (large), or gap-12 (extra large)"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Grid Examples</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div className="bg-barbie text-white p-6 rounded-lg text-center font-bold">1</div>
              <div className="bg-sky text-white p-6 rounded-lg text-center font-bold">2</div>
              <div className="bg-purple-400 text-white p-6 rounded-lg text-center font-bold">3</div>
              <div className="bg-green-400 text-white p-6 rounded-lg text-center font-bold">4</div>
            </div>
            <p className="mt-4 text-sm text-pink-700">💡 Grid is perfect for card layouts, image galleries, and dashboard designs!</p>
          </div>
        </div>
      </section>

      {/* Spacing Section */}
      <section id="spacing" className="max-w-6xl mx-auto px-6 py-16 bg-white/50">
        <h3 className="text-3xl font-bold mb-6">📏 Spacing - Breathing Room</h3>
        <p className="mb-8 text-lg">Padding and margin give your elements space to breathe. Think of padding as the space inside, margin as space outside!</p>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Padding (Inside Space)</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">p-</code> for padding (space inside the element).</p>
            <InteractiveCodeEditor
              defaultCode={`<div class="bg-barbie text-white p-8 rounded-xl">
  More Padding = More Space Inside
</div>`}
              description="Try p-2 (tiny), p-4 (small), p-6 (medium), p-8 (large), or p-12 (huge)"
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Margin (Outside Space)</h4>
            <p className="mb-4 text-pink-800">Use <code className="bg-pink-100 px-2 py-1 rounded">m-</code> for margin (space outside the element).</p>
            <div className="bg-pink-50 p-4 rounded">
              <div className="bg-barbie text-white p-4 rounded m-8 inline-block">I have margin!</div>
            </div>
            <p className="mt-4 text-sm text-pink-700">💡 Try m-4, m-6, m-8, or m-12. Use mx- for horizontal, my- for vertical!</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h4 className="text-xl font-bold mb-4">Spacing Reference</h4>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div>
                <p className="font-semibold text-barbie mb-2">Padding Classes:</p>
                <ul className="text-sm space-y-1 text-pink-800">
                  <li>• p-1 = 0.25rem (4px)</li>
                  <li>• p-2 = 0.5rem (8px)</li>
                  <li>• p-4 = 1rem (16px)</li>
                  <li>• p-6 = 1.5rem (24px)</li>
                  <li>• p-8 = 2rem (32px)</li>
                  <li>• p-12 = 3rem (48px)</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-barbie mb-2">Directional:</p>
                <ul className="text-sm space-y-1 text-pink-800">
                  <li>• pt- = padding top</li>
                  <li>• pb- = padding bottom</li>
                  <li>• pl- = padding left</li>
                  <li>• pr- = padding right</li>
                  <li>• px- = horizontal (left + right)</li>
                  <li>• py- = vertical (top + bottom)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section id="tips" className="max-w-4xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-8">💅 Beginner Confidence Tips</h3>
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-lg">🌷 <strong>You don&apos;t need to memorize everything</strong> — Google + docs are normal. Even pros look things up!</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-lg">🌷 <strong>Copying examples is learning, not cheating.</strong> Start with examples, then modify them to make them yours!</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-lg">🌷 <strong>Your code doesn&apos;t need to be perfect to be powerful.</strong> Working code &gt; perfect code!</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-lg">🌷 <strong>Experiment fearlessly!</strong> The interactive editors above let you try things without breaking anything.</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-lg">🌷 <strong>Combine classes like outfits.</strong> Mix and match until it looks good to you!</p>
          </div>
        </div>

        <div className="mt-12 bg-pink-50 border-l-4 border-barbie p-6 rounded-xl">
          <h4 className="text-xl font-bold mb-4">🚀 Next Steps</h4>
          <ul className="space-y-2 text-pink-800">
            <li>✅ Practice with the interactive editors above</li>
            <li>✅ Try building a simple card or button</li>
            <li>✅ Check out the <a href="https://tailwindcss.com/docs" className="text-barbie underline font-semibold" target="_blank" rel="noopener noreferrer">official Tailwind docs</a></li>
            <li>✅ Build something small - a profile card, a button, or a simple layout</li>
            <li>✅ Remember: every expert was once a beginner! 💖</li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-barbie text-white text-center p-6">
        <p className="text-sm">Made with 💖 by Pretty in Pink! · Tailwind CSS Tutorial Blog</p>
      </footer>
    </div>
  );
}

/*
Author: Julliana Onor
Description: This page handles all core functionality.
*/