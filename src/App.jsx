const plans = [
  {
    name: 'Free',
    price: 0,
    features: ['10 users included', '2 GB of storage', 'Email support', 'Help center access'],
    button: 'Sign up for free',
    outline: true,
  },
  {
    name: 'Pro',
    price: 15,
    features: ['20 users included', '10 GB of storage', 'Priority email support', 'Help center access'],
    button: 'Get started',
  },
  {
    name: 'Enterprise',
    price: 29,
    features: ['30 users included', '15 GB of storage', 'Phone and email support', 'Help center access'],
    button: 'Contact us',
  },
]

function Navbar() {
  return (
    <nav className="bg-gray-100 px-8 py-3 flex flex-col sm:flex-row justify-between items-center gap-2">
      <h5 className="text-xl text-gray-800">Company name</h5>
      <div className="flex gap-3 text-gray-700">
        <a href="#" className="underline hover:text-blue-600">Features</a>
        <a href="#" className="underline hover:text-blue-600">Enterprise</a>
        <a href="#" className="underline hover:text-blue-600">Support</a>
        <a href="#" className="underline hover:text-blue-600">Pricing</a>
      </div>
    </nav>
  )
}

function PlanCard({ plan }) {
  return (
    <div className="flex-1 border border-gray-200 rounded shadow-sm text-center">
      <div className="bg-gray-50 border-b border-gray-200 py-2 text-2xl text-gray-800">{plan.name}</div>
      <div className="p-4">
        <h2 className="text-4xl text-gray-800 my-4">
          ${plan.price} <span className="text-gray-500">/ mo</span>
        </h2>
        <ul className="text-gray-700 mb-6 space-y-1">
          {plan.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <button
          className={
            plan.outline
              ? 'w-full py-2 text-xl rounded border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
              : 'w-full py-2 text-xl rounded bg-blue-600 text-white hover:bg-blue-700'
          }
        >
          {plan.button}
        </button>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-white">
      <h1 className="text-center text-5xl sm:text-6xl font-light py-10">Using Tailwind in React</h1>

      <div className="max-w-6xl mx-auto">
        <Navbar />

        <div className="text-center px-4 my-8">
          <h1 className="text-4xl font-semibold text-gray-800 mb-3">Pricing</h1>
          <p className="text-gray-500 text-lg font-light">
            Quickly build an effective pricing table for your potential customers with this Bootstrap example. Its built with default Bootstrap components and utilities with little customization.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-5 px-4 pb-10">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
