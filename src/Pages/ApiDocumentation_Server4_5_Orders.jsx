// Add these sections before the final closing tags in ApiDocumentation.jsx

{
  /* Server 4 Section */
}
{
  activeSection === "server4" && (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-linear-to-br from-orange-500 to-red-600 rounded-[24px] p-6 text-white shadow-xl">
        <h2 className="text-2xl font-bold mb-2">Server 4 - All Countries</h2>
        <p className="text-white/90">Alternative server with global coverage</p>
      </div>

      {/* Get Countries */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Get Countries
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="GET" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/4/countries
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "service": "All countries (server 4)",
  "countries": [
    {
      "name": "Kazakhstan",
      "code": "2"
    },
    {
      "name": "China",
      "code": "3"
    },
    {
      "name": "USA",
      "code": "5"
    },
    {
      "name": "Malaysia",
      "code": "6"
    },
    {
      "name": "Indonesia",
      "code": "7"
    },
    {
      "name": "Philippines",
      "code": "8"
    }
  ]
}`}
            />
          </div>
        </div>
      </div>

      {/* Get Services */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Get Services
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="GET" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/4/services
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "service": "All countries (server 4)",
  "services": [
    {
      "name": "VKontakte",
      "code": "1"
    },
    {
      "name": "WeChat",
      "code": "2"
    },
    {
      "name": "Telegram",
      "code": "3"
    },
    {
      "name": "OK",
      "code": "4"
    },
    {
      "name": "Instagram",
      "code": "5"
    },
    {
      "name": "Whatsapp",
      "code": "6"
    },
    {
      "name": "Viber",
      "code": "121"
    },
    {
      "name": "Google,youtube,Gmail",
      "code": "122"
    }
  ]
}`}
            />
          </div>
        </div>
      </div>

      {/* Get Price */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Get Price
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="POST" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/4/price
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Request Body
            </h4>
            <CodeBlock
              code={`{
  "country": "5",
  "service": "3"
}`}
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "status": "success",
  "server": "All countries (server 4)",
  "data": {
    "price": 1800.98043,
    "currency": "NGN"
  }
}`}
            />
          </div>
        </div>
      </div>

      {/* Buy Number */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Buy Number
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="POST" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/4/purchase
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Request Body
            </h4>
            <CodeBlock
              code={`{
  "country": "5",
  "service": "3"
}`}
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "status": "success",
  "server": "All countries (server 4)",
  "data": {
    "number_order_id": "TEST_69A3588AD45A7",
    "number": "+12694455154",
    "activation_id": 15541579,
    "record_id": 21,
    "expire_at": "2026-02-28T21:25:14.874395Z",
    "cost": 1800.98043,
    "server_id": "4"
  }
}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

{
  /* Server 5 Section */
}
{
  activeSection === "server5" && (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-linear-to-br from-pink-500 to-purple-600 rounded-[24px] p-6 text-white shadow-xl">
        <h2 className="text-2xl font-bold mb-2">Server 5 - All Countries</h2>
        <p className="text-white/90">Advanced server with provider selection</p>
      </div>

      {/* Get Countries */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Get Countries
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="GET" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/5/countries
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "service": "All countries (server 5)",
  "countries": [
    {
      "code": "afghanistan",
      "name": "Afghanistan"
    },
    {
      "code": "albania",
      "name": "Albania"
    },
    {
      "code": "algeria",
      "name": "Algeria"
    },
    {
      "code": "angola",
      "name": "Angola"
    },
    {
      "code": "antiguaandbarbuda",
      "name": "Antigua and Barbuda"
    },
    {
      "code": "argentina",
      "name": "Argentina"
    }
  ]
}`}
            />
          </div>
        </div>
      </div>

      {/* Get Services */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Get Services
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="GET" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/5/services?provider=usa
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Fetch services for a specific provider
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Query Parameters
            </h4>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mb-3">
              <code className="text-sm">provider=usa</code>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "service": "All countries (server 5)",
  "services": [
    {
      "name": "11exch",
      "code": "11exch"
    },
    {
      "name": "1688",
      "code": "1688"
    },
    {
      "name": "1kkirana",
      "code": "1kkirana"
    },
    {
      "name": "1mg",
      "code": "1mg"
    },
    {
      "name": "1xbet",
      "code": "1xbet"
    },
    {
      "name": "23red",
      "code": "23red"
    }
  ]
}`}
            />
          </div>
        </div>
      </div>

      {/* Get Providers */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Get Providers
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="GET" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/5/provider?country=usa&service=telegram
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Get available providers for a specific country and service
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Query Parameters
            </h4>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mb-3 space-y-1">
              <div>
                <code className="text-sm">country=usa</code>
              </div>
              <div>
                <code className="text-sm">service=telegram</code>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "country": "usa",
  "service": "telegram",
  "providers": [
    {
      "name": "virtual28",
      "code": "virtual28"
    },
    {
      "name": "virtual40",
      "code": "virtual40"
    },
    {
      "name": "virtual51",
      "code": "virtual51"
    },
    {
      "name": "virtual63",
      "code": "virtual63"
    }
  ]
}`}
            />
          </div>
        </div>
      </div>

      {/* Get Price */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Get Price
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="POST" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/5/price
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Request Body
            </h4>
            <CodeBlock
              code={`{
  "country": "usa",
  "service": "telegram",
  "provider": "virtual28"
}`}
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "status": "success",
  "server": "All countries (server 5)",
  "data": {
    "price": 1800.011,
    "currency": "NGN"
  }
}`}
            />
          </div>
        </div>
      </div>

      {/* Buy Number */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Buy Number
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="POST" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/5/purchase
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Request Body
            </h4>
            <CodeBlock
              code={`{
  "country": "usa",
  "service": "telegram",
  "provider": "virtual28"
}`}
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "status": "success",
  "server": "All countries (server 5)",
  "data": {
    "number_order_id": "TEST_69A37C01C9E49",
    "number": "+14032029882",
    "activation_id": 62671828,
    "record_id": 23,
    "expire_at": "2026-02-28T23:56:33.830414Z",
    "cost": 1800.0081796,
    "server_id": "5"
  }
}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

{
  /* Number Orders Section */
}
{
  activeSection === "orders" && (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-linear-to-br from-indigo-500 to-blue-600 rounded-[24px] p-6 text-white shadow-xl">
        <ShoppingCart className="w-12 h-12 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Number Orders</h2>
        <p className="text-white/90">
          Manage and retrieve your number orders and OTPs
        </p>
      </div>

      {/* Get Numbers */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Get All Numbers
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="GET" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/numbers
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Retrieve all your number orders
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`[
  {
    "otp": "62-966",
    "server_service": "All countries (server 2)",
    "order_type": "buy",
    "service_name": "WeChat",
    "status": "cancelled",
    "number_order_id": "df7c4f48-9554-40c3-bc29-a9cc821d33dd"
  },
  {
    "otp": null,
    "number": "+16163531255",
    "server_service": "All countries (server 2)",
    "order_type": "buy",
    "service_name": "WeChat",
    "status": "pending_sms",
    "number_order_id": "b66849c8-ba4e-45f4-8a6f-6da04a2be2cc"
  }
]`}
            />
          </div>
        </div>
      </div>

      {/* Get Number OTP */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Get Number OTP
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="POST" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/number/otp
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Retrieve the OTP for a specific number
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Request Body
            </h4>
            <CodeBlock
              code={`{
  "number": "+13207772050"
}`}
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "otp": "23134",
  "number": "+13207772050",
  "expire_at": null
}`}
            />
          </div>
        </div>
      </div>

      {/* Cancel Number */}
      <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Cancel Number Order
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <EndpointBadge method="POST" />
              <span className="text-sm font-mono text-gray-600 dark:text-gray-400">
                /user/service/3/cancel
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Cancel an active number order
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Request Body
            </h4>
            <CodeBlock
              code={`{
  "number_order_id": "14e668d2-2115-4dbe-9bca-d6ff17a4b4b2"
}`}
            />
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Sample Response
            </h4>
            <CodeBlock
              code={`{
  "status": "success",
  "server": "All countries (server 2)",
  "data": {
    "message": "Order cancelled successfully"
  }
}`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
