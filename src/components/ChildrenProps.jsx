function Card({children, title, color = 'cyan-2002'}){
    const colorClasses = {
      blue: "border-blue-700 bg-blue-200",
      green: "border-green-700 bg-green-200",
      amber: "border-amber-700 bg-amber-200",
      amber1: "border-amber-800 bg-amber-100",
      lime: "border-lime-700 bg-lime-200",
      red: "border-red-700 bg-red-200"
    }

    return(
      <div className={`border-l-4 p-6 rounded-xl shadow-2xs ${colorClasses[color]}`}>
        {title && <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>}
        <div className="text-gray-800">{children}</div>
      </div>
    )
}

function Container({children, layout = "vertical"}){
    const layoutClasses = {
      vertical:"flex flex-cols space-y-4",
      horizontal:"flex flex-row flex-wrap gap-4",
      grid:"grid gird-cols-1 md:grid-cols-2 gap-4"
    }
    return(
      <div className={layoutClasses[layout]}>{children}</div>
    )
}

function ChildrenProps() {
  return (
    <section className="p-8 bg-white rounded-xl shadow-lg test-grey-600">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">Children Props</h2>
        <p className="text-gray-600 mb-6">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quas laborum vel ratione explicabo aut labore.</p>
        <div className="space-y-6 text-gray-800">
          <div>
            <h3>Card Component with Children</h3>
            <Container layout="grid">
              <Card title='User Profile' color = 'amber1'>
                <p className="mb-2">
                  <strong>Name:</strong>Vaibhav Pandey
                </p>
                <p className="mb-2">
                  <strong>Email:</strong>vaibhavpandey2506@gmail.com
                </p>
                <p className="mb-2">
                  <strong>Role:</strong>Admin
                </p>
              </Card>

              <Card title='User Profile' color='blue'>
                <p className="mb-2">
                  <strong>Name:</strong>Vaibhav Pandey
                </p>
                <p className="mb-2">
                  <strong>Email:</strong>vaibhavpandey2506@gmail.com
                </p>
                <p className="mb-2">
                  <strong>Role:</strong>Admin
                </p>
              </Card>

              <Card title='User Profile' color='green'>
                <p className="mb-2">
                  <strong>Name:</strong>Vaibhav Pandey
                </p>
                <p className="mb-2">
                  <strong>Email:</strong>vaibhavpandey2506@gmail.com
                </p>
                <p className="mb-2">
                  <strong>Role:</strong>Admin
                </p>
              </Card>

              <Card title='User Profile' color='red'>
                <p className="mb-2">
                  <strong>Name:</strong>Vaibhav Pandey
                </p>
                <p className="mb-2">
                  <strong>Email:</strong>vaibhavpandey2506@gmail.com
                </p>
                <p className="mb-2">
                  <strong>Role:</strong>Admin
                </p>
              </Card>

              <Card title='User Profile' color='amber'>
                <p className="mb-2">
                  <strong>Name:</strong>Vaibhav Pandey
                </p>
                <p className="mb-2">
                  <strong>Email:</strong>vaibhavpandey2506@gmail.com
                </p>
                <p className="mb-2">
                  <strong>Role:</strong>Admin
                </p>
              </Card>

              <Card title='User Profile' color='lime'>
                <p className="mb-2">
                  <strong>Name:</strong>Vaibhav Pandey
                </p>
                <p className="mb-2">
                  <strong>Email:</strong>vaibhavpandey2506@gmail.com
                </p>
                <p className="mb-2">
                  <strong>Role:</strong>Admin
                </p>
              </Card>

            </Container>
          </div>
        </div>
    </section>
  )
}

export default ChildrenProps