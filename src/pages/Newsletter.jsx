import React from 'react'
import { Form, redirect, useNavigation } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const newsletterURL = 'https://www.course-api.com/cocktails-newsletter'

export const action = async ({ request }) => {
  const formData = await request.formData()
  const data = Object.fromEntries(formData)

  try {
    const respond = await axios.post(newsletterURL, data)

    return redirect('/')
  } catch (error) {
    console.log(error)
    toast.error(error?.response?.data?.msg)
    return error
  }
}

const Newsletter = () => {
  const navigation = useNavigation()
  const isSubmitting = navigation.state === 'submitting'
  return (
    <div>
      <Form className="form" method="POST">
        <h4 style={{ textAlign: 'center', marginBottom: '2rem' }}>
          Newsletter
        </h4>
        <div className="form-row">
          <label htmlFor="name">Name</label>
          <input
            className="form-input"
            id="name"
            type="text"
            name="name"
            required
          ></input>
        </div>
        <div className="form-row">
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            name="lastName"
            className="form-input"
            id="lastName"
            required
          ></input>
        </div>
        <div className="form-row">
          <label htmlFor="email">Last Name</label>
          <input
            type="text"
            defaultValue="test@test.com"
            name="email"
            className="form-input"
            id="email"
            required
          ></input>
        </div>
        <button className="btn btn-block" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'submitting' : 'submit'}
        </button>
      </Form>
    </div>
  )
}

export default Newsletter
