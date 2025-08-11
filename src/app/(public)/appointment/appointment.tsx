'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';
import { BannerSection } from '@/components/BannerSection';
import allService from '@/service/Service';
import { toast } from 'sonner';

const schema = yup.object().shape({
    name: yup.string().required('Name is required'),
    phone: yup.string().required('Phone is required').min(10, 'Phone number must be at least 10 digits').matches(/^\d+$/, 'Phone number must contain only digits'),
    email: yup.string().email('Invalid email').required('Email is required'),
    preferred_datetime: yup.string().required('Preferred date and time is required'),
    health_concern: yup.string().required('Please describe your health concern'),
});

type AppointmentFormData = yup.InferType<typeof schema>;

export default function AppointmentPage() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<AppointmentFormData>({
        resolver: yupResolver(schema),
    });

    const [loading, setLoading] = useState(false);

    const onSubmit = async (data: AppointmentFormData) => {
        const formattedData = {
            ...data,
            preferred_datetime: data.preferred_datetime.replace('T', ' '),
        };

        setLoading(true);
        try {
            const response = await allService.addAppointment(formattedData);
            if (response) {
                toast.success('Appointment request submitted successfully!');
                reset();
            }
        } catch  {
            toast.error('There was an error submitting your request. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section>
            <BannerSection
                title="Book Your Appointment"
                description="Take the first step towards better health"
                imageSrc="/blog.jpg"
            />

            <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                <div className="w-full mx-auto text-center mb-8">
                    <h1 className="text-3xl font-bold font-cormorant text-gray-900 mb-4">
                        Book Your Consultation Today
                    </h1>
                    <p className="text-secondaryText max-w-3xl mx-auto font-mulish text-lg leading-relaxed">
                        Take the first step towards better health. Fill in the form below to schedule your Ayurvedic consultation. Our team will get in touch with you shortly.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl mx-auto" noValidate>
                    <Card className="shadow-none bg-gray-100">
                        <CardContent className="p-6 space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Your Name</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="Pradikshya"
                                    className="bg-white"
                                    {...register('name')}
                                    aria-invalid={!!errors.name}
                                    aria-describedby="name-error"
                                />
                                {errors.name && (
                                    <p id="name-error" className="text-red-500 text-sm">{errors.name.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    autoComplete="tel"
                                    placeholder="Enter here"
                                    className="bg-white"
                                    {...register('phone')}
                                    aria-invalid={!!errors.phone}
                                    aria-describedby="phone-error"
                                />
                                {errors.phone && (
                                    <p id="phone-error" className="text-red-500 text-sm">{errors.phone.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="Enter your email"
                                    className="bg-white"
                                    {...register('email')}
                                    aria-invalid={!!errors.email}
                                    aria-describedby="email-error"
                                />
                                {errors.email && (
                                    <p id="email-error" className="text-red-500 text-sm">{errors.email.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="preferred_datetime">Preferred Date & Time</Label>
                                <div className="relative">
                                    <Input
                                        id="preferred_datetime"
                                        type="datetime-local"
                                        className="pr-10 bg-white"
                                        {...register('preferred_datetime')}
                                        aria-invalid={!!errors.preferred_datetime}
                                        aria-describedby="preferred-datetime-error"
                                    />
                                    <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                                </div>
                                {errors.preferred_datetime && (
                                    <p id="preferred-datetime-error" className="text-red-500 text-sm">{errors.preferred_datetime.message}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="health_concern">Health Concern</Label>
                                <Textarea
                                    id="health_concern"
                                    rows={4}
                                    placeholder="Please describe your health concerns..."
                                    className="bg-white"
                                    {...register('health_concern')}
                                    aria-invalid={!!errors.health_concern}
                                    aria-describedby="health-concern-error"
                                />
                                {errors.health_concern && (
                                    <p id="health-concern-error" className="text-red-500 text-sm">{errors.health_concern.message}</p>
                                )}
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200"
                            >
                                {loading ? 'Submitting...' : 'Submit'}
                            </Button>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </section>
    );
}
